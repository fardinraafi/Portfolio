// GitHub-backed CMS for /admin. Every write is a real commit on main, so Vercel redeploys it.
// Needs Vercel env: GITHUB_TOKEN (fine-grained, Contents: read & write on the repo).
// Optional: GITHUB_REPO (default fardinraafi/Portfolio), GITHUB_BRANCH (default main).
const A = require('./_auth.js');

const REPO = process.env.GITHUB_REPO || 'fardinraafi/Portfolio';
const BRANCH = process.env.GITHUB_BRANCH || 'main';
const GH = 'https://api.github.com/repos/' + REPO;

// What the panel may touch. Server code, config and secrets stay off limits,
// except the Fifi knowledge files, which are plain data.
const EDITABLE_API = ['api/_kb.js', 'api/_about.js', 'api/_site.json', 'api/_friends.js'];
const TEXT_EXT = /\.(html|css|js|json|md|txt|xml|svg)$/i;
const BIN_EXT = /\.(webp|png|jpe?g|gif|avif|ico|pdf|mp4|webm|woff2)$/i;
function allowed(p) {
    if (typeof p !== 'string' || !p || p.length > 200) return false;
    if (p.startsWith('/') || p.includes('..') || p.includes('\\') || /[^\w\-./ ()]/.test(p)) return false;
    if (EDITABLE_API.includes(p)) return true;
    if (/^(api|\.github|node_modules|\.vercel)\//.test(p)) return false;
    if (/(^|\/)(vercel\.json|package(-lock)?\.json|\.env[^/]*|\.gitignore)$/i.test(p)) return false;
    return TEXT_EXT.test(p) || BIN_EXT.test(p);
}

async function gh(path, opts = {}) {
    const r = await fetch(path.startsWith('http') ? path : GH + path, {
        ...opts,
        headers: { Authorization: 'Bearer ' + process.env.GITHUB_TOKEN, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'frkr-admin', ...(opts.headers || {}) }
    });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) { const e = new Error(d.message || ('GitHub error ' + r.status)); e.status = r.status; throw e; }
    return d;
}
const body = req => { let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } } return b || {}; };
const enc = p => p.split('/').map(encodeURIComponent).join('/');

// One atomic commit with many files (blog publish = post + listing + sitemap together).
async function commitFiles(files, message) {
    const ref = await gh('/git/ref/heads/' + BRANCH);
    const base = await gh('/git/commits/' + ref.object.sha);
    const tree = [];
    for (const f of files) {
        if (!allowed(f.path)) throw Object.assign(new Error('Not allowed: ' + f.path), { status: 403 });
        if (f.delete) { tree.push({ path: f.path, mode: '100644', type: 'blob', sha: null }); continue; }
        const blob = await gh('/git/blobs', { method: 'POST', body: JSON.stringify(f.b64 != null ? { content: f.b64, encoding: 'base64' } : { content: String(f.content), encoding: 'utf-8' }) });
        tree.push({ path: f.path, mode: '100644', type: 'blob', sha: blob.sha });
    }
    const t = await gh('/git/trees', { method: 'POST', body: JSON.stringify({ base_tree: base.tree.sha, tree }) });
    const c = await gh('/git/commits', { method: 'POST', body: JSON.stringify({ message: String(message || 'Update from admin').slice(0, 300) + '\n\nPublished from fardinraafi.com/admin', tree: t.sha, parents: [base.sha] }) });
    await gh('/git/refs/heads/' + BRANCH, { method: 'PATCH', body: JSON.stringify({ sha: c.sha }) });
    return c.sha;
}

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    if (!(await A.requireAdmin(req, res))) return;
    if (!process.env.GITHUB_TOKEN) return res.status(503).json({ error: 'Add GITHUB_TOKEN in Vercel to enable publishing.', setup: true });
    try {
        if (req.method === 'GET') {
            const op = req.query.op;
            if (op === 'status') { const r = await gh(''); return res.status(200).json({ ok: true, repo: r.full_name, branch: BRANCH, push: !!(r.permissions && r.permissions.push) }); }
            if (op === 'tree') {
                const ref = await gh('/git/ref/heads/' + BRANCH);
                const t = await gh('/git/trees/' + ref.object.sha + '?recursive=1');
                return res.status(200).json({ head: ref.object.sha, files: t.tree.filter(x => x.type === 'blob' && allowed(x.path)).map(x => ({ path: x.path, size: x.size, sha: x.sha })) });
            }
            if (op === 'file') {
                const p = String(req.query.path || ''); if (!allowed(p)) return res.status(403).json({ error: 'Not allowed' });
                const ref = req.query.ref ? '&ref=' + encodeURIComponent(req.query.ref) : '&ref=' + BRANCH;
                const f = await gh('/contents/' + enc(p) + '?' + ref.slice(1));
                let content = null;
                if (TEXT_EXT.test(p)) {
                    if (f.content) content = Buffer.from(f.content, 'base64').toString('utf8');
                    else { const b = await gh('/git/blobs/' + f.sha); content = Buffer.from(b.content, 'base64').toString('utf8'); }
                }
                return res.status(200).json({ path: p, sha: f.sha, size: f.size, content });
            }
            if (op === 'history') {
                const p = req.query.path ? '&path=' + encodeURIComponent(req.query.path) : '';
                const list = await gh('/commits?sha=' + BRANCH + '&per_page=' + Math.min(+req.query.n || 25, 60) + p);
                return res.status(200).json({ commits: list.map(c => ({ sha: c.sha, msg: c.commit.message.split('\n')[0], t: c.commit.author.date, by: c.commit.author.name })) });
            }
            if (op === 'deploy') {
                const sha = String(req.query.sha || BRANCH);
                const s = await gh('/commits/' + encodeURIComponent(sha) + '/status').catch(() => null);
                const st = s && s.statuses && s.statuses.find(x => /vercel/i.test(x.context || ''));
                return res.status(200).json({ state: st ? st.state : (s ? s.state : 'unknown'), url: st ? st.target_url : null });
            }
            return res.status(400).json({ error: 'Unknown op' });
        }
        if (req.method === 'POST') {
            const b = body(req);
            if (b.op === 'commit') {
                if (!Array.isArray(b.files) || !b.files.length || b.files.length > 40) return res.status(400).json({ error: 'Send 1 to 40 files' });
                for (const f of b.files) if (!allowed(f.path)) return res.status(403).json({ error: 'Not allowed: ' + f.path });
                const sha = await commitFiles(b.files, b.message);
                return res.status(200).json({ ok: true, sha });
            }
            if (b.op === 'revert') {
                // Restore one file to how it was at an older commit.
                const p = String(b.path || ''); if (!allowed(p)) return res.status(403).json({ error: 'Not allowed' });
                const f = await gh('/contents/' + enc(p) + '?ref=' + encodeURIComponent(b.sha));
                const blob = f.content ? f.content.replace(/\n/g, '') : (await gh('/git/blobs/' + f.sha)).content.replace(/\n/g, '');
                const sha = await commitFiles([{ path: p, b64: blob }], 'Restore ' + p + ' to ' + String(b.sha).slice(0, 7));
                return res.status(200).json({ ok: true, sha });
            }
            return res.status(400).json({ error: 'Unknown op' });
        }
        res.status(405).json({ error: 'Method not allowed' });
    } catch (e) {
        res.status(e.status && e.status < 600 ? (e.status === 409 ? 409 : e.status) : 500).json({ error: e.message });
    }
};
