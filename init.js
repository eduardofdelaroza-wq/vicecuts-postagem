// Starts a Direct Post (FILE_UPLOAD). Only the fields the user chose on the page are sent.
const { call, readJson } = require("./_tiktok");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const b = await readJson(req);
  if (!b.privacy_level) return res.status(400).json({ error: { code: "missing_privacy", message: "Choose who can view this post." } });
  return call(req, res, "post/publish/video/init/", {
    post_info: {
      title: String(b.title || "").slice(0, 2200),
      privacy_level: b.privacy_level,
      disable_comment: !b.allow_comment,
      disable_duet: !b.allow_duet,
      disable_stitch: !b.allow_stitch,
      brand_organic_toggle: !!b.brand_organic,
      brand_content_toggle: !!b.brand_content,
    },
    source_info: { source: "FILE_UPLOAD", video_size: b.video_size, chunk_size: b.chunk_size, total_chunk_count: b.total_chunk_count },
  });
};
