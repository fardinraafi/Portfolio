// Content tools helper for /admin (reached through /api/content, rewritten to /api/admin?__r=content).
// Read-only: lists the redirects in vercel.json (which the GitHub API allowlist keeps uneditable)
// and can check how live URLs on this site respond, without following redirects.
const A = require('./_auth.js');

const SITE = (process.env.SITE_URL || 'https://fardinraafi.com').replace(/\/$/, '');

module.exports = async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Robots-Tag', 'noindex');
    if (!(await A.requireAdmin(req, res))) return;
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    const op = req.query.op;
    if (op === 'redirects') {
        let cfg = {};
        try { cfg = require('../vercel.json'); } catch (e) { return res.status(500).json({ error: 'Could not read vercel.json' }); }
        return res.status(200).json({
            redirects: (cfg.redirects || []).map(r => ({ source: String(r.source), destination: String(r.destination), permanent: r.permanent !== false, statusCode: r.statusCode || null })),
            rewrites: (cfg.rewrites || []).length, cleanUrls: !!cfg.cleanUrls, trailingSlash: cfg.trailingSlash === true
        });
    }
    if (op === 'check') {
        // same-site paths only, so this can never be used to probe other hosts
        const paths = String(req.query.paths || '').split(',').map(s => s.trim()).filter(p => /^\/(?!\/)[\w\-./%~]*$/.test(p) && p.length < 200).slice(0, 40);
        const out = await Promise.all(paths.map(async p => {
            try {
                const r = await fetch(SITE + p, { method: 'HEAD', redirect: 'manual' });
                return { path: p, status: r.status, location: r.headers.get('location') || null };
            } catch (e) { return { path: p, status: 0, location: null }; }
        }));
        return res.status(200).json({ results: out });
    }
    return res.status(400).json({ error: 'Unknown op' });
};
