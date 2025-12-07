import pool from '../config/db.js';

export const getAllStations = async () => {
  const [rows] = await pool.query('CALL GetAllStations()');
  return rows;
};

export const getAvailableStations = async () => {
  const [rows] = await pool.query('CALL GetAvailableStations()');
  return rows;
};

export const getStationsByDateTime = async (date, start_time , end_time) => {
  const [rows] = await pool.query('CALL GetAvailableStationsByDateTime(?, ?, ?)', [
    date, start_time, end_time
  ]);
  return rows[0];
};


export const updateStationStatus = async (station_id, status) => {
  await pool.query(
    'CALL UpdateStationStatus(?, ?)',
    [station_id, status]
  );
};

export const getStationOverview = async () => {
  const [result] = await pool.query('CALL GetStationOverview()');
  return result[0];
};
