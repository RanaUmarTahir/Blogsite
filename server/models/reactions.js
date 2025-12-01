import pool from "../db.js";

const Reacions = {
  createReaction: async (user_id, blog_id) => {
    const res = await pool.query(
      `INSERT INTO reactions (user_id, blog_id, reaction) VALUES ($1, $2, 'like') RETURNING *`,
      [user_id, blog_id]
    );
    return res.rowCount > 0;
  },

  removeReaction: async (user_id, blog_id) => {
   const res = await pool.query(
     `DELETE FROM reactions WHERE user_id = $1 AND blog_id = $2 RETURNING *`,
     [user_id, blog_id]
   );
    return res.rowCount > 0;
  },
  existing: async (user_id, blog_id) => {
    const res =  await pool.query(
      `SELECT * FROM reactions WHERE user_id = $1 AND blog_id = $2`,
      [user_id, blog_id]
    );
    return res;
  },
  getReactionsCount: async (blog_id) => {
    const res = await pool.query(
      `SELECT COUNT(*) FROM reactions WHERE blog_id = $1`,
      [blog_id]
    );
    return parseInt(res.rows[0].count, 10);
  },
  getUserReaction: async (user_id) => {
    const res = await pool.query(
      "SELECT blog_id FROM reactions WHERE user_id = $1",
      [user_id]
    );
    return res.rows;
  },
};
export default Reacions;
