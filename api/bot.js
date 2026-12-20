// Telegram bot webhook — handles commands and replies with buttons.
// Token is read from the TELEGRAM_BOT_TOKEN env var in Vercel (never in code).
//
// Only Telegram may call this. When the webhook is set, Telegram is given a secret that it sends back
// with every update, and an update without it is refused. The secret is made from the bot token, so
// there is nothing extra to store. After a new deployment or a new bot token, open
// https://www.opnhelix.xyz/api/bot?setup=1 once. That only points the bot at this site, so it is
// harmless if a stranger opens it.

import { createHash, createHmac, timingSafeEqual } from "node:crypto";

const SITE = "https://opnhelix.xyz";
const HOOK = "https://www.opnhelix.xyz/api/bot"; // Telegram does not follow redirects, so this is the final address
const APP_LINK = "https://t.me/OpenHelixAppBot/Openhelix";

const secretFor = (token) => createHmac("sha256", token).update("openhelix-webhook-v1").digest("hex");
const sha = (v) => createHash("sha256").update(String(v)).digest();

async function setup(token, res) {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== "production") return res.status(403).json({ ok: false, error: "Run this on the live site." });
  try {
    const r = await fetch(`https://api.telegram.org/bot${token}/setWebhook`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url: HOOK, secret_token: secretFor(token), allowed_updates: ["message", "edited_message"] }),
    });
    const j = await r.json();
    return res.status(200).json(j && j.ok ? { ok: true, note: "The bot is connected." } : { ok: false, error: "Telegram refused. Check the bot token in Vercel." });
  } catch {
    return res.status(200).json({ ok: false, error: "Could not reach Telegram. Try again." });
  }
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  const token = process.env.TELEGRAM_BOT_TOKEN;
  // Health check / browser visit
  if (req.method !== "POST") {
    if (req.query && req.query.setup && token) return setup(token, res);
    return res.status(200).json({ ok: true, bot: "OpenHelix", note: "Webhook is live." });
  }

  if (!token) return res.status(200).json({ ok: false, error: "Missing TELEGRAM_BOT_TOKEN" });

  const given = (req.headers || {})["x-telegram-bot-api-secret-token"] || "";
  if (!timingSafeEqual(sha(given), sha(secretFor(token)))) return res.status(401).json({ ok: false, error: "Not from Telegram" });

  let update = req.body;
  if (typeof update === "string") { try { update = JSON.parse(update); } catch { update = {}; } }

  const msg = update && (update.message || update.edited_message);
  if (!msg || typeof msg.text !== "string" || !msg.chat || !Number.isSafeInteger(msg.chat.id)) return res.status(200).json({ ok: true });

  const chatId = msg.chat.id;
  const text = msg.text.trim().toLowerCase().split(/\s+/)[0]; // first token, e.g. "/start"
  const cmd = text.replace(/@.*$/, ""); // strip @BotName in groups

  const send = (body) =>
    fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, parse_mode: "HTML", disable_web_page_preview: false, ...body }),
    });

  const openAppButton = {
    inline_keyboard: [
      [{ text: "🚀 Launch OpenHelix", url: APP_LINK }],
      [{ text: "🌐 Website", url: SITE }, { text: "📄 Whitepaper", url: `${SITE}/whitepaper.html` }],
    ],
  };

  let reply;
  switch (cmd) {
    case "/start":
      reply = {
        text:
          "<b>Welcome to OpenHelix</b> — the Web3 launch operating system.\n\n" +
          "Create tokens, add liquidity, and build trusted projects on BNB Chain and 6 more EVM networks — no code required.\n\n" +
          "Tap below to launch the app.",
        reply_markup: openAppButton,
      };
      break;
    case "/app":
      reply = { text: "Launch the OpenHelix Studio:", reply_markup: { inline_keyboard: [[{ text: "🚀 Open OpenHelix", url: APP_LINK }]] } };
      break;
    case "/website":
      reply = { text: `🌐 Our website: ${SITE}`, reply_markup: { inline_keyboard: [[{ text: "Open website", url: SITE }]] } };
      break;
    case "/whitepaper":
      reply = { text: "📄 Read the OpenHelix whitepaper:", reply_markup: { inline_keyboard: [[{ text: "Open whitepaper", url: `${SITE}/whitepaper.html` }]] } };
      break;
    case "/tokenomics":
    case "/phelix":
      reply = {
        text:
          "<b>PHELIX Tokenomics</b>\n\n" +
          "Total supply: <b>1,000,000,000</b> (fixed, BNB Chain)\n" +
          "Initial FDV: <b>$50M</b> (listing price $0.05)\n" +
          "Strategic round: <b>$5M raised at $0.025</b> (200M PHELIX)\n" +
          "Planned release at TGE: <b>400,000,000 (40%)</b>\n" +
          "Full unlock: <b>48 months</b> · no public sale\n\n" +
          "• Ecosystem Growth — 22% (220M)\n" +
          "• Strategic / Private Sale — 20% (200M), 6-mo cliff\n" +
          "• Community &amp; Rewards — 18% (180M)\n" +
          "• Team &amp; Advisors — 14% (140M), 12-mo cliff\n" +
          "• Treasury Reserve — 11% (110M)\n" +
          "• Liquidity Provision — 9% (90M), 100% at TGE\n" +
          "• Marketing &amp; Partnerships — 6% (60M)\n\n" +
          "Planned release: 40% at TGE → 52% Y1 → 76% Y2 → 88% Y3 → 100% Y4.\n\n" +
          "This is a plan. The token contract does not enforce it.",
        reply_markup: { inline_keyboard: [
          [{ text: "📄 Full 4-year schedule", url: `${SITE}/tokenomics.html` }],
          [{ text: "📊 Download schedule (Excel)", url: `${SITE}/PHELIX-Tokenomics.xlsx` }],
        ] },
      };
      break;
    case "/help":
      reply = {
        text:
          "<b>OpenHelix — Help</b>\n\n" +
          "/start — Welcome & launch button\n" +
          "/app — Open the Studio\n" +
          "/website — Visit the website\n" +
          "/whitepaper — Read the whitepaper\n" +
          "/tokenomics — PHELIX supply &amp; vesting\n\n" +
          "Questions? Reach us on X or Telegram, linked from the site.",
        reply_markup: openAppButton,
      };
      break;
    default:
      // Unknown command or plain text
      if (cmd.startsWith("/")) {
        reply = { text: "I didn't recognize that. Try /start, /app, /website, /whitepaper, /tokenomics or /help.", reply_markup: openAppButton };
      } else {
        return res.status(200).json({ ok: true }); // ignore non-commands silently
      }
  }

  try { await send(reply); } catch (e) { /* swallow */ }
  return res.status(200).json({ ok: true });
}
