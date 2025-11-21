import express from "express";
import {
  index,
  getVideos,
  uploadVideo,
} from "../controllers/home.controller.js";
import { upload } from "../middleware/multer.js";

const router = express.Router();
router.get("/", index);
router.get("/get-videos", getVideos);
router.post("/upload-video", uploadVideo);

export default router;
