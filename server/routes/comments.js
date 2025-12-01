import express from "express";
import { addComment, fetchComments } from "../controllers/comments.js";
import verifyToken from "../middlewares/auth.js";

const router = express.Router();

router.post("/:blogId/comment", verifyToken, addComment);
router.get("/:blogId/comments", fetchComments);

export default router;
