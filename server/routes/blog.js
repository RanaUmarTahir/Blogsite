import express from "express";
import { createBlog, getBlogs } from "../controllers/blog.js";
import verifyToken from "../middlewares/auth.js";

import multer from "multer";
import path from "path";

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/create", verifyToken, upload.single("image"), createBlog);
router.get("/blogsList", getBlogs);

export default router;
