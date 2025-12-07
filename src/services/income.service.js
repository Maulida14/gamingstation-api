import pool from '../config/db.js';

export const getDailyIncome = async (date) => {
  const [result] = await pool.query('SELECT GetDailyIncome(?) AS total', [date]);
  return result[0];
};

export const getIncomeSummary = async () => {
  const [result] = await pool.query('CALL GetDailyIncomeSummary()');
  return result[0];
};

export const getTotalIncome = async () => {
  const [result] = await pool.query('SELECT GetTotalOverallIncome() AS total');
  return result[0];
};
