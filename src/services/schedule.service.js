import pool from '../config/db.js';

export const getAllSchedules = async () => {
  const [rows] = await pool.query('CALL GetAllSchedules()');
  return rows;
};
