// Shared helpers. Files starting with "_" are not exposed as routes by Vercel.
const API = "https://open.tiktokapis.com/v2";

function cookies(req) {
  const out = {};
  (req.headers.cookie || "").split(";").forEach((c) => {
    const i = c.indexOf("=");
    if (i > 0) out[c.slice(0, i).trim()] = decodeURIComponent(c.slice(i + 1).trim());
  });
  return out;
}

function setCookie(res, name, value, maxAge) {
  const prev = res.getHeader("Set-Cookie") || [];
  const list = Array.isArray(prev) ? prev : [prev];
  list.push(`${name}=${encodeURIComponent(value)}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`);
  res.setHeader("Set-Cookie", list);
}

function redirectUri(req) {
  return process.env.TIKTOK_REDIRECT_URI || `https://${req.headers.host}/api/callback`;
}

async function readJson(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") return JSON.parse(req.body || "{}");
  let raw = "";
  for await (const chunk of req) raw += chunk;
  return JSON.parse(raw || "{}");
}

// POST to the TikTok API with the logged-in user's token. Replies with TikTok's JSON as-is.
async function call(req, res, path, body) {
  const token = cookies(req).tt_token;
  if (!token) return res.status(401).json({ error: { code: "not_logged_in", message: "Connect your TikTok account first." } });
  const r = await fetch(`${API}/${path}`, {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json; charset=UTF-8" },
    body: JSON.stringify(body || {}),
  });
  const j = await r.json().catch(() => ({ error: { code: "bad_response", message: `HTTP ${r.status}` } }));
  return res.status(r.status).json(j);
}

module.exports = { API, cookies, setCookie, redirectUri, readJson, call };
