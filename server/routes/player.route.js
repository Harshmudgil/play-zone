import express from "express";
import { play, streamVideo } from "../controllers/player.controller.js";

const router = express.Router();

router.get("/stream/:videoId", streamVideo);
router.get("/:videoId", play);
// router.get("/play/video?=", );

export default router;
