import * as stationService from '../services/station.service.js';

export const getAllStations = async (req, res, next) => {
  try {
    const data = await stationService.getStations();
    res.json({ message: "Semua stasiun", data });
  } catch (err) {
    next(err);
  }
};

export const getAvailableStations = async (req, res, next) => {
  try {
    const data = await stationService.getAvailableStations();
    res.json({ message: "Stasiun tersedia", data });
  } catch (err) {
    next(err);
  }
};

export const getStationsByDateTime = async (req, res, next) => {
  try {
    const { date, start_time, end_time } = req.query;
    const data = await stationService.getStationsByDateTime(
      date,
      start_time,
      end_time
    );
    res.json({
      message: "Stasiun tersedia berdasarkan waktu",
      data
    });
  } catch (err) {
    next(err);
  }
};

export const updateStationStatus = async (req, res, next) => {
  try {
    const { station_id } = req.params;
    const { status } = req.body;

    await stationService.updateStationStatus(station_id, status);
    return res.status(200).json({
      message: "Status station berhasil diperbarui"
    });
  } catch (err) {
    next(err);
  }
};

export const getStationOverview = async (req, res, next) => {
  try {
    const data = await stationService.getStationOverview();
    res.json({ message: "Ringkasan stasiun", data });
  } catch (err) {
    next(err);
  }
};
