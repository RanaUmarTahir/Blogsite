import pool from "../db.js";

const Blog = {
  createBlog: async (user_id, title, content, image_url) => {
    const res = await pool.query(
      `INSERT into blogs (title, content, image_url, user_id) VALUES($1,$2,$3,$4) RETURNING *`,
      [title, content, image_url, user_id]
    );
    return res.rows[0];
  },
  getAllBlogs: async () => {
    const res = await pool.query(
      `SELECT blogs.*, users.name from blogs
            JOIN users ON blogs.user_id=users.id
            ORDER BY blogs.created_at DESC `
    );
    return res.rows;
  },
};
export default Blog;
