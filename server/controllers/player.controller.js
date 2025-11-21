import fs, { read } from "fs";
import path from "path";
import Video from "../models/video.model.js";
import asyncHandler from "../utils/asyncHandler.js";

const __dirname = path.resolve();

const play = (req, res) => {
  res.sendFile(path.join(__dirname, "../client/template/player.html"));
};

const streamVideo = asyncHandler(async (req, res) => {
  const { videoId } = req.params ?? "";
  const video = await Video.findOne({ url: videoId }).select(
    "-_id -createdAt -updatedAt -__v"
  );
  if (!video) {
    return res.status(404).send("Video not found");
  }
  const videoPath = __dirname + "/uploads/" + video.url;
  if (!fs.existsSync(videoPath)) {
    return res.status(404).send("Video not found");
  }
  const stat = fs.statSync(videoPath);
  const fileSize = stat.size;
  const range = req.headers.range;

  if (!range) {
    res.writeHead(200, {
      "Content-Type": "video/mp4",
      "Content-Length": fileSize,
    });
    return fs.createReadStream(videoPath).pipe(res);
  }

  const CHUNK_SIZE = 10 ** 6;
  const start = Number(range.replace(/\D/g, ""));
  const end = Math.min(start + CHUNK_SIZE, fileSize - 1);

  const contentLength = end - start + 1;

  res.writeHead(206, {
    "Content-Range": `bytes ${start}-${end}/${fileSize}`,
    "Accept-Ranges": "bytes",
    "Content-Length": contentLength,
    "Content-Type": "video/mp4",
  });

  const videoStream = fs.createReadStream(videoPath, { start, end });
  videoStream.pipe(res);
});

export { play, streamVideo };
