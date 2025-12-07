import * as scheduleService from '../services/schedule.service.js';

export const getAllSchedules = async (req, res, next) => {
  try {
    const data = await scheduleService.getAllSchedules();
    res.json({ message: "Jadwal charging", data });
  } catch (err) {
    next(err);
  }
};
