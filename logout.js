const { setCookie } = require("./_tiktok");

module.exports = (req, res) => {
  setCookie(res, "tt_token", "", 0);
  res.statusCode = 302;
  res.setHeader("Location", "/");
  res.end();
};
