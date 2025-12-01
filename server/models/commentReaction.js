import pool from "../db.js";

const CommentReaction = {
  existing: async (user_id, comment_id) => {
    const res = await pool.query(
      `SELECT * FROM comment_reactions WHERE user_id=$1 AND comment_id=$2`,
      [user_id, comment_id]
    );
    return res;
  },
  removeCommentReaction: async (user_id, comment_id) => {
    const res = await pool.query(
      `DELETE FROM comment_reactions WHERE user_id=$1 AND comment_id=$2 `,
      [user_id, comment_id]
    );
    return res.rowCount > 0;
  },
  likeComment: async (user_id, comment_id) => {
    const res = await pool.query(
      `INSERT INTO comment_reactions(user_id, comment_id, reaction) VALUES ($1, $2, 'like')`,
      [user_id, comment_id]
    );
    return res.rowCount > 0;
  },
  getCommentReactions: async (comment_id) => {
    const res = await pool.query(
      `SELECT * FROM comment_reactions WHERE comment_id=$1`,
      [comment_id]
    );
    return res.rows;
  },

  getReactionsCount: async (comment_id) => {
    const res = await pool.query(
      `SELECT COUNT(*) FROM comment_reactions WHERE comment_id = $1 AND reaction = 'like'`,
      [comment_id]
    );
    return parseInt(res.rows[0].count, 10);
  },
};
export default CommentReaction;
