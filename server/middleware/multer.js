import multer from "multer";
import path from "path";
import fs from "fs";

const __dirname = path.resolve();
const destination = path.join(__dirname, "../server/uploads");

const uploadStream = fs.createWriteStream(destination);



export const upload = multer({ storage: storage });
