// Latest creator info: nickname, avatar, allowed privacy levels, interaction settings, max duration.
const { call } = require("./_tiktok");

module.exports = (req, res) => call(req, res, "post/publish/creator_info/query/", {});
