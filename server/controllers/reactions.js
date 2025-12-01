import Reactions from "../models/reactions.js";
import { io } from "../app.js";

export const toggleReaction = async (req, res) => {
  const userId = req.user?.id;
  const blogId = parseInt(req.params.blogId);

  try {
    const existing = await Reactions.existing(userId, blogId);

    if (existing.rows.length > 0) {
      await Reactions.removeReaction(userId, blogId);
      const count = await Reactions.getReactionsCount(blogId);
      io.emit("blogReactionUpdated", { blogId, liked: false, count });
      return res.json({ liked: false });
    } else {
      await Reactions.createReaction(userId, blogId);
      const count = await Reactions.getReactionsCount(blogId);
      io.emit("blogReactionUpdated", { blogId, liked: true, count });
      return res.json({ liked: true });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

export const likeCount = async (req, res) => {
  const blogId = parseInt(req.params.blogId);
  try {
    const count = await Reactions.getReactionsCount(blogId);
    res.json({ likes: count });
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error getting like count", error: err.message });
  }
};

export const getUserReactions = async (req, res) => {
  try {
    const reactions = await Reactions.getUserReaction(req.user.id);
    res.json(reactions);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Failed to fetch reactions" });
  }
};
