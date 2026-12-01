// TikTok redirects here after the user authorizes. Exchanges the code for a token kept in an HttpOnly cookie.
const { API, cookies, setCookie, redirectUri } = require("./_tiktok");

function back(res, msg) {
  res.statusCode = 302;
  res.setHeader("Location", msg ? `/?erro=${encodeURIComponent(msg)}` : "/");
  res.end();
}

module.exports = async (req, res) => {
  const url = new URL(req.url, `https://${req.headers.host}`);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  if (url.searchParams.get("error")) return back(res, url.searchParams.get("error_description") || url.searchParams.get("error"));
  if (!code || !state || state !== cookies(req).tt_state) return back(res, "Invalid login state. Please try again.");

  const r = await fetch(`${API}/oauth/token/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY || "",
      client_secret: process.env.TIKTOK_CLIENT_SECRET || "",
      code,
      grant_type: "authorization_code",
      redirect_uri: redirectUri(req),
    }),
  });
  const j = await r.json().catch(() => ({}));
  if (!j.access_token) return back(res, j.error_description || j.error || `Login failed (HTTP ${r.status})`);
  setCookie(res, "tt_state", "", 0);
  setCookie(res, "tt_token", j.access_token, Math.min(j.expires_in || 86400, 86400));
  back(res);
};
