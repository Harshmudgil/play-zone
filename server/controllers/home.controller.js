import path from "path";
import { __dirname } from "../constants/constant.js";
import Video from "../models/video.model.js";
import busboy from "busboy";
import fs from "fs";
import asyncHandler from "../utils/asyncHandler.js";

const index = (req, res) => {
  return res.sendFile(path.join(__dirname, "../client/template/home.html"));
};

const getVideos = asyncHandler(async (req, res) => {
  const videos = await Video.find().select("-_id -createdAt -updatedAt -__v");
  if (videos.length > 0) {
    return res.status(200).json({ data: videos });
  } else {
    return res.status(200).json({ data: [] });
  }
});

const uploadVideo = async (req, res) => {
  try {
    const { title, description } = req.body;
    const file = req.file;
    const videoUrl = `${file.filename}`;
    const newVideo = await Video.create({
      title: title,
      description: description,
      url: videoUrl,
    });
    if (!newVideo) {
      res.status(400).json({ message: "Video upload failed" });
    }
    res
      .status(201)
      .json({ message: "Video uploaded successfully", data: newVideo });
  } catch (error) {
    console.error("Error uploading video:", error);
    res.status(500).json({ message: "Server error during video upload" });
  }
};
export { index, getVideos, uploadVideo };
