import CommentReaction from "../models/commentReaction.js";
import { io } from "../app.js";

export const toggleCommentReaction = async (req, res) => {
  const userId = req.user?.id;
  const commentId = parseInt(req.params.comment_id);

  try {
    const existing = await CommentReaction.existing(userId, commentId);

    if (existing.rows.length > 0) {
      await CommentReaction.removeCommentReaction(userId, commentId);
      const count = await CommentReaction.getReactionsCount(commentId);
      io.emit("commentReactionUpdated", { commentId, liked: false, count });
      return res.json({ liked: false });
    } else {
      await CommentReaction.likeComment(userId, commentId);
      const count = await CommentReaction.getReactionsCount(commentId);
      io.emit("commentReactionUpdated", { commentId, liked: true, count });
      return res.json({ liked: true });
    }
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

export const getCommentReactions = async (req, res) => {
  const commentId = parseInt(req.params.comment_id);
  try {
    const count = await CommentReaction.getReactionsCount(commentId);
    res.json({ likes: count });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};
