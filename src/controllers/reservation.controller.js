import * as reservationService from '../services/reservation.service.js';

export const addReservation = async (req, res, next) => {
  try {
    const user_id = req.user.user_id; 
    const result = await reservationService.addReservation(user_id, req.body);
    res.status(201).json({
      message: "Reservasi berhasil",
      data: result
    });
  } catch (error) {
    next(error);
  }
};


export const cancelReservation = async (req, res, next) => {
  try {
    const result = await reservationService.cancelReservation(req.body.reservation_id);
    res.json({ message: "Reservasi dibatalkan", data: result });
  } catch (err) {
    next(err);
  }
};

export const processReservation = async (req, res, next) => {
  try {
    const { reservation_id } = req.params;
    const { schedule_id, action } = req.body;

    await reservationService.processReservation(
      schedule_id,
      reservation_id,
      action
    );
    res.status(200).json({
      message: `Reservasi berhasil diproses: ${action}`
    });
  } catch (error) {
    next(error);
  }
};

export const getPendingReservations = async (req, res, next) => {
  try {
    const data = await reservationService.getPendingReservations();
    res.json({ message: "Reservasi pending", data });
  } catch (err) {
    next(err);
  }
};

export const getReservationDetails = async (req, res, next) => {
  try {
    const data = await reservationService.getReservationDetails();
    res.json({ message: "Detail reservasi", data });
  } catch (err) {
    next(err);
  }
};