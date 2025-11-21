import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import path from "path";
import { __dirname } from "./constants/constant.js";

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../client")));
app.use(express.static(path.join(__dirname, "../server/uploads")));

import homeRouter from "./routes/home.route.js";
import playerRouter from "./routes/player.route.js";

app.use("/", homeRouter);

app.use("/play/", playerRouter);

export default app;
