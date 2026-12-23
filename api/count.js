// Usage counter. GET ?t=tool -> {n}. POST {t} -> +1 (rate limited per IP).
const R = require('./_redis.js');
const TOOLS = new Set(['social-sizes']);
module.exports = async (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  const t = String((req.query && req.query.t) || (req.body && (typeof req.body === 'string' ? JSON.parse(req.body || '{}').t : req.body.t)) || '');
  if (!TOOLS.has(t)) return res.status(400).json({ error: 'Unknown tool' });
  if (!R.enabled) return res.status(200).json({ n: 0 });
  if (req.method === 'POST') { if (!(await R.limited('cnt:' + R.ipOf(req), 60, 3600))) await R.pipeline([['INCR', 'count:' + t]]); }
  else if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
  const r = await R.pipeline([['GET', 'count:' + t]]); return res.status(200).json({ n: Number(r && r[0]) || 0 });
};
