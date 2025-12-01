import Blog from "../models/blog.js";
import { io } from "../app.js";

export const createBlog = async (req, res) => {
  const { title, content } = req.body;
  const image = req.file?.filename || null;
  const userId = req.user.id;

  try {
    const blog = await Blog.createBlog(userId, title, content, image);
    console.log("New Blog:", { title, content, image });
    const newBlog = blog;
    io.emit("newBlog", newBlog);
    res.status(201).json(newBlog);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error creating blog", error: err.message });
  }
};

export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.getAllBlogs();
    res.json(blogs);
  } catch (err) {
    res
      .status(500)
      .json({ message: "Error fetching blogs", error: err.message });
  }
};
