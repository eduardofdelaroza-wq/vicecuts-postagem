// Starts TikTok Login Kit (web). Scopes: basic profile + Direct Post + upload as draft.
const crypto = require("crypto");
const { setCookie, redirectUri } = require("./_tiktok");

module.exports = (req, res) => {
  const state = crypto.randomBytes(16).toString("hex");
  setCookie(res, "tt_state", state, 600);
  const q = new URLSearchParams({
    client_key: process.env.TIKTOK_CLIENT_KEY || "",
    scope: "user.info.basic,video.publish,video.upload",
    response_type: "code",
    redirect_uri: redirectUri(req),
    state,
  });
  res.statusCode = 302;
  res.setHeader("Location", `https://www.tiktok.com/v2/auth/authorize/?${q}`);
  res.end();
};
