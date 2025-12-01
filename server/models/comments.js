import pool from "../db.js";

const Comments = {
  addComment: async (user_id, blog_id, content, parentCommentId) => {
    const res = await pool.query(
      `INSERT INTO comments (user_id, blog_id, content, parent_comment_id) VALUES ($1, $2, $3, $4) RETURNING *`,
      [user_id, blog_id, content, parentCommentId || null]
    );
    return res.rows[0];
  },

  getComments: async (blog_id) => {
    const res = await pool.query(
      `SELECT comments.*, users.name AS user_name
       FROM comments JOIN users ON comments.user_id = users.id
        WHERE comments.blog_id = $1 ORDER BY created_at DESC`,
      [blog_id]
    );
    return res.rows;
  },
};
export default Comments;
