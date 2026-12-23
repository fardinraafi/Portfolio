// Content Calendar Builder: Groq writes a month of post ideas as JSON. Client fills in dates, sizes and times.
const R = require('./_redis.js');
const MODELS = ['openai/gpt-oss-120b', 'openai/gpt-oss-20b'];
const FORMATS = ['reel', 'carousel', 'single', 'story', 'text', 'short', 'video', 'thread'];
const PILLARS = ['Educate', 'Entertain', 'Sell', 'Community'];
const clean = (v, n) => String(v || '').replace(/[\u2013\u2014]/g, ',').replace(/\s+/g, ' ').trim().slice(0, n);
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') return res.status(405).json({ error: 'POST only' });
  const origin = req.headers.origin || '';
  if (origin && !/^https:\/\/(www\.)?fardinraafi\.com$|\.vercel\.app$|^http:\/\/localhost/.test(origin)) return res.status(403).json({ error: 'forbidden' });
  if (!process.env.GROQ_API_KEY) return res.status(503).json({ error: 'no key' });
  const ip = R.ipOf(req);
  if (await R.limited('cal:' + ip, 12, 3600)) return res.status(429).json({ error: 'Too many plans this hour. Try again later.' });
  if (await R.limited('groq-day', 1200, 86400)) return res.status(429).json({ error: 'daily cap' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const n = Math.max(4, Math.min(30, parseInt(b.count) || 12));
  const niche = clean(b.niche, 160), brand = clean(b.brand, 80), goal = clean(b.goal, 40), audience = clean(b.audience, 160);
  const modes = (Array.isArray(b.modes) ? b.modes : []).map(m => clean(m, 30)).slice(0, 4);
  const plats = (Array.isArray(b.plats) ? b.plats : []).map(p => clean(p, 20)).slice(0, 6);
  const month = clean(b.month, 40), events = (Array.isArray(b.events) ? b.events : []).map(e => clean(e, 60)).slice(0, 8);
  const lang = b.lang === 'bn' ? 'Banglish (Bangla written in English letters mixed with English), natural for Bangladeshi audiences' : b.lang === 'bangla' ? 'Bangla script' : 'English';
  if (!niche) return res.status(400).json({ error: 'Tell me your niche first.' });
  const sys = `You are a senior social media strategist. Plan exactly ${n} posts for one month.
Account: ${brand || 'unnamed'}. Niche: ${niche}. Audience: ${audience || 'not given'}. Main goal: ${goal || 'growth'}.
This is for: ${modes.join(', ') || 'a general creator'}. Platforms: ${plats.join(', ')}. Month: ${month}.
${events.length ? 'Dates and occasions to use where they fit: ' + events.join('; ') + '.' : ''}
Rules:
- Mix the pillars ${PILLARS.join(', ')} so no more than 2 in a row are the same. Only use Sell if selling fits the account.
- Spread posts across the given platforms and use formats that suit each: ${FORMATS.join(', ')}.
- Every idea must be specific to the niche, never generic filler. Vary the angles.
- hook: the first line or first 2 seconds, under 12 words, scroll-stopping.
- caption: 2 to 4 short sentences, ready to post, in ${lang}. No em dashes or en dashes.
- hashtags: 3 to 6 relevant tags, no spaces inside tags.
Return ONLY JSON: {"posts":[{"platform":"one of the platforms","format":"one of the formats","pillar":"one of the pillars","idea":"what the post is, one sentence","hook":"...","caption":"...","hashtags":["#a","#b"]}]}`;
  try {
    let r, err = '';
    for (const model of MODELS) {
      r = await fetch('https://api.groq.com/openai/v1/chat/completions', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + process.env.GROQ_API_KEY },
        body: JSON.stringify({ model, temperature: 0.9, max_tokens: 7000, reasoning_effort: 'low', include_reasoning: false, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: sys }, { role: 'user', content: 'Plan the posts now.' }] }) });
      if (r.ok) break; err = (await r.text()).slice(0, 200);
    }
    if (!r.ok) return res.status(502).json({ error: 'upstream ' + r.status, detail: err });
    const d = await r.json(); let j = {};
    try { j = JSON.parse(d.choices[0].message.content); } catch (e) { return res.status(502).json({ error: 'bad json' }); }
    const posts = (j.posts || []).slice(0, n).map(p => ({ platform: clean(p.platform, 20), format: FORMATS.includes(String(p.format).toLowerCase()) ? String(p.format).toLowerCase() : 'single',
      pillar: PILLARS.includes(p.pillar) ? p.pillar : 'Educate', idea: clean(p.idea, 220), hook: clean(p.hook, 120), caption: clean(p.caption, 700),
      hashtags: (Array.isArray(p.hashtags) ? p.hashtags : []).map(h => '#' + String(h).replace(/[#\s]/g, '')).filter(h => h.length > 1).slice(0, 6) }));
    if (!posts.length) return res.status(502).json({ error: 'empty' });
    return res.status(200).json({ posts });
  } catch (e) { return res.status(502).json({ error: 'fetch failed' }); }
};
