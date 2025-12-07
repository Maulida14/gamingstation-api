import pool from '../config/db.js';

export const addUser = async ({ name, email, phone_number, role, password }) => {
  const [result] = await pool.query(
    'CALL AddUser(?,?,?,?,?)',
    [name, email, phone_number, role, password]
  );
  return result;
};

export const getUserHistory = async (user_id) => {
  const [result] = await pool.query('CALL GetUserReservationHistory(?)', [user_id]);
  return result[0];
};

export const getTotalPayment = async (user_id) => {
  const [result] = await pool.query('SELECT GetTotalUserPayment(?) AS total', [user_id]);
  return result[0];
};

export const getPendingPayment = async (user_id) => {
    const [result] = await pool.query('SELECT GetUserPendingTotalPayment(?) AS total', [user_id]);
    return result[0];
}