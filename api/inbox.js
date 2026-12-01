// Upload as draft: the video goes to the creator's TikTok inbox, and they finish caption and settings in the TikTok app.
const { call, readJson } = require("./_tiktok");

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).end();
  const b = await readJson(req);
  return call(req, res, "post/publish/inbox/video/init/", {
    source_info: { source: "FILE_UPLOAD", video_size: b.video_size, chunk_size: b.chunk_size, total_chunk_count: b.total_chunk_count },
  });
};
