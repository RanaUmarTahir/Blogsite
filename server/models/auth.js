import pool from "../db.js";

const Auth = {
  createUser: async (name, email, hashedPassword) => {
    try {
      const res = await pool.query(
        "INSERT into users (name, email, password) VALUES ($1, $2, $3) returning *",
        [name, email, hashedPassword]
      );
      return res.rows[0];
    } catch (error) {
      throw new Error(`failed to create user:${error.message}`);
    }
  },
  getUserByEmail: async (email) => {
    try {
      const res = await pool.query("SELECT * FROM users where email=$1", [
        email,
      ]);
      return res.rows[0];
    } catch (error) {
      throw new Error(`Failed to fetch User : ${error.message}`);
    }
  },
};
export default Auth;
