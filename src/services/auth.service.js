import pool from '../config/db.js';

export const login = async (email, password) => {
  const [rows] = await pool.query('CALL LoginUser(?, ?)', [email, password]);
  return rows[0][0];
};
