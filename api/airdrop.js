// PHELIX airdrop. Registration ended on 15 December 2026 and is closed for good.
//
// GET  /api/airdrop  -> { open:false, count, opens, closes, drop }
// GET  /api/airdrop?export=csv, with the header  Authorization: Bearer AIRDROP_ADMIN_KEY
//                    -> the old entries, with a "check" column for entries that repeat a name.
// POST /api/airdrop  -> always refused.
//
// The old form never asked people to prove that a Telegram name, an X name or a wallet was theirs, so
// it must not be opened again. A new airdrop needs Telegram Login, a wallet signature, and one
// all-or-nothing database step that saves every name together.
//
// Storage: Upstash Redis. Uses KV_REST_API_URL / KV_REST_API_TOKEN
// or UPSTASH_REDIS_REST_URL / UPSTASH_REDIS_REST_TOKEN.

import { createHash, timingSafeEqual } from 'node:crypto';

const OPENS = Date.parse('2026-11-25T00:00:00Z');
const CLOSES = Date.parse('2026-12-15T23:59:59Z');
const DROP = '2026-12-17';
const WRONG_LIMIT = 5; // wrong keys allowed in an hour from one internet address

const URL_ = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis(cmds) {
  const r = await fetch(URL_.replace(/\/$/, '') + '/pipeline', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + TOKEN, 'Content-Type': 'application/json' },
    body: JSON.stringify(cmds),
  });
  if (!r.ok) throw new Error('storage ' + r.status);
  const out = await r.json();
  return out.map(x => { if (x.error) throw new Error(x.error); return x.result; });
}

const sha = v => createHash('sha256').update(String(v)).digest();
const sameKey = (a, b) => timingSafeEqual(sha(a), sha(b));
// A cell that starts with one of these signs could run as a formula in a spreadsheet.
const csvCell = v => { const s = String(v ?? ''); return '"' + (/^[=+\-@\t\r]/.test(s) ? "'" : '') + s.replace(/"/g, '""') + '"'; };
const visitor = req => String((req.headers || {})['x-forwarded-for'] || '').split(',')[0].trim() || 'unknown';

function toCsv(rows) {
  const seen = { telegram: {}, x: {} };
  for (const k of ['telegram', 'x']) rows.forEach((r, i) => { const v = String(r[k] || '').toLowerCase(); if (v) (seen[k][v] = seen[k][v] || []).push(i + 1); });
  const repeats = (r, i) => ['telegram', 'x'].map(k => {
    const others = (seen[k][String(r[k] || '').toLowerCase()] || []).filter(n => n !== i + 1);
    return others.length ? `same ${k === 'x' ? 'X' : 'Telegram'} name as ${others.slice(0, 10).map(n => '#' + n).join(' ')}${others.length > 10 ? ' and more' : ''}` : '';
  }).filter(Boolean).join('; ');
  return ['#,telegram,x,evm_address,registered_utc,check']
    .concat(rows.map((r, i) => [i + 1, r.telegram, r.x || '', r.address, new Date(r.ts).toISOString(), repeats(r, i) || 'names not proven'].map(csvCell).join(',')))
    .join('\n');
}

async function exportList(req, res) {
  const want = process.env.AIRDROP_ADMIN_KEY;
  const given = (/^Bearer (.+)$/.exec(String((req.headers || {}).authorization || '')) || [])[1] || '';
  if ((req.query || {}).key !== undefined) {
    return res.status(400).json({ ok: false, error: 'Do not put the key in the web address. Change the key, then use the admin page.' });
  }
  const slot = 'airdrop:wrong:' + visitor(req);
  // Count every try before looking at the key, so a burst of tries cannot slip past the limit.
  const [n] = await redis([['INCR', slot], ['EXPIRE', slot, 3600]]);
  if (n > WRONG_LIMIT) return res.status(429).json({ ok: false, error: 'Too many wrong keys. Try again in an hour.' });
  if (!want || !given || !sameKey(given, want)) return res.status(403).json({ ok: false, error: 'Forbidden' });
  await redis([['DEL', slot]]);
  const [all] = await redis([['HGETALL', 'airdrop:entries']]);
  const rows = [];
  for (let i = 0; i < (all || []).length; i += 2) rows.push(JSON.parse(all[i + 1]));
  rows.sort((a, b) => a.ts - b.ts);
  res.setHeader('Content-Type', 'text/csv; charset=utf-8');
  res.setHeader('Content-Disposition', 'attachment; filename="phelix-airdrop-entries.csv"');
  return res.status(200).send(toCsv(rows));
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  if (req.method === 'POST') return res.status(403).json({ ok: false, error: 'Registration is closed.' });
  if (req.method !== 'GET') return res.status(405).json({ ok: false, error: 'Method not allowed' });

  const wantsList = !!(req.query || {}).export;
  const state = { ok: true, open: false, count: null, opens: OPENS, closes: CLOSES, drop: DROP };
  if (!URL_ || !TOKEN) {
    return wantsList ? res.status(503).json({ ok: false, error: 'The database is not connected.' }) : res.status(200).json(state);
  }
  try {
    if (wantsList) return await exportList(req, res);
    const [count] = await redis([['HLEN', 'airdrop:entries']]);
    return res.status(200).json({ ...state, count });
  } catch (e) {
    return res.status(500).json({ ok: false, error: 'Something went wrong. Please try again.' });
  }
}
