// Tool ratings. GET ?t=tool -> {avg,count}. POST {t, stars 1-5} -> one vote per IP per tool (re-voting replaces it).
const crypto = require('crypto');
const R = require('./_redis.js');
const TOOLS = new Set(['social-sizes']);
const stats = async t => { const r = await R.pipeline([['HVALS', 'rate:' + t]]); const v = (r && r[0] || []).map(Number).filter(n => n >= 1 && n <= 5);
  return { count: v.length, avg: v.length ? Math.round(v.reduce((a, b) => a + b, 0) / v.length * 10) / 10 : 0 }; };
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const t = String((req.query && req.query.t) || (req.body && req.body.t) || '');
  if (!TOOLS.has(t)) return res.status(400).json({ error: 'Unknown tool' });
  if (!R.enabled) return res.status(503).json({ error: 'Ratings are not set up yet.' });
  if (req.method === 'GET') return res.status(200).json(await stats(t));
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  const origin = String(req.headers.origin || '');
  if (origin && !/^https:\/\/(www\.)?fardinraafi\.com$|^https:\/\/[\w-]+\.vercel\.app$|^http:\/\/localhost(:\d+)?$/.test(origin)) return res.status(403).json({ error: 'Not allowed' });
  let b = req.body; if (typeof b === 'string') { try { b = JSON.parse(b); } catch (e) { b = {}; } }
  const stars = Math.round(Number(b && b.stars));
  if (!(stars >= 1 && stars <= 5)) return res.status(400).json({ error: 'Pick 1 to 5 stars.' });
  const ip = R.ipOf(req); if (await R.limited('rate:' + ip, 10, 3600)) return res.status(429).json({ error: 'Too many votes. Try later.' });
  const who = crypto.createHash('sha256').update(ip + '|' + (req.headers['user-agent'] || '') + '|fr-rate').digest('hex').slice(0, 24);
  await R.pipeline([['HSET', 'rate:' + t, who, String(stars)]]);
  return res.status(200).json(await stats(t));
};
