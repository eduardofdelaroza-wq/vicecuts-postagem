// Post processing status.
const { call, readJson } = require("./_tiktok");

module.exports = async (req, res) => {
  const b = await readJson(req);
  return call(req, res, "post/publish/status/fetch/", { publish_id: b.publish_id });
};
