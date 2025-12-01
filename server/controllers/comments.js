import Comments from "../models/comments.js";
import { io } from "../app.js";

export const addComment = async (req, res) => {
  try {
    const comment = await Comments.addComment(
      req.user.id,
      req.params.blogId,
      req.body.content,
      req.body.parentCommentId
    );
    io.emit("newComment", {
      blogId: req.params.blogId,
      comment: comment,
    });
    res.status(201).json(comment);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error adding comment", error: err.message });
  }
};

export const fetchComments = async (req, res) => {
  try {
    const comments = await Comments.getComments(req.params.blogId);
    res.json(comments);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching comments", error: err.message });
  }
};
