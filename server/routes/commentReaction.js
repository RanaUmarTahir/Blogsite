import express from "express";
import verifyToken from "../middlewares/auth.js";
import {
  getCommentReactions,
  toggleCommentReaction,
} from "../controllers/commentReaction.js";
const router = express.Router();

router.patch("/:comment_id/toggle", verifyToken, toggleCommentReaction);
router.get("/:comment_id/count", getCommentReactions);

export default router;
