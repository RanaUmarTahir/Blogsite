import express from "express";
import {
  getUserReactions,
    likeCount,
  toggleReaction,
  } from "../controllers/reactions.js";
import verifyToken from "../middlewares/auth.js";

const router = express.Router();

router.patch("/:blogId/toggle", verifyToken, toggleReaction);
router.get("/:blogId/count", likeCount);
router.get("/user", verifyToken, getUserReactions);

export default router;
