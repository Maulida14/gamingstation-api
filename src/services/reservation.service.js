import pool from '../config/db.js';

export const addReservation = async (user_id, body) => {
  const { station_id, date, start_time, end_time, payment_method} = body;

  const [result] = await pool.query(
    'CALL AddReservation(?, ?, ?, ?, ?, ?)',
    [user_id, station_id, date, start_time, end_time, payment_method]
  );

  return result;
};

export const cancelReservation = async (reservation_id) => {
  const [result] = await pool.query('CALL CancelReservation(?)', [reservation_id]);
  return result;
};

export const processReservation = async (schedule_id, reservation_id, action) => {
  await pool.query(
    'CALL ProcessReservation(?, ?, ?)',
    [schedule_id, reservation_id, action]
  );
};

export const getPendingReservations = async () => {
  const [result] = await pool.query('CALL GetPendingReservations()');
  return result[0];
};

export const getReservationDetails = async () => {
  const [rows] = await pool.query('CALL GetReservationDetails()');
  return rows[0];
};