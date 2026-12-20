// Returns the name, symbol and logo for a Solana token that an earlier version of the Studio created.
// Those tokens point here from the blockchain, so this address has to keep working.
// Anyone can put any name in the link, so the answer says clearly that OpenHelix has not checked the token.

const one = v => String((Array.isArray(v) ? v[0] : v) ?? "");
const clean = (v, n) => one(v).replace(/[\u0000-\u001f\u007f-\u009f\u200b-\u200f\u202a-\u202e\u2060-\u2069\ufeff]/g, "").trim().slice(0, n);

export default function handler(req, res) {
  const q = req.query || {};
  let image = "";
  try { const u = new URL(one(q.img)); if (u.protocol === "https:" && u.href.length <= 500) image = u.href; } catch { /* no logo */ }
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Cache-Control", "public, max-age=86400");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.setHeader("X-Robots-Tag", "noindex");
  res.status(200).json({
    name: clean(q.n, 64),
    symbol: clean(q.s, 16),
    description: "Details supplied by the token's creator. OpenHelix has not checked or approved this token.",
    image,
  });
}
