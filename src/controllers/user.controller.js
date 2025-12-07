import * as userService from '../services/user.service.js';

export const addUser = async (req, res, next) => {
  try {
    const { name, email, phone_number, role, password } = req.body;
    await userService.addUser({name, email, phone_number, role, password});
    res.status(201).json({
      message: "User berhasil ditambahkan"
    });
  } catch (err) {
    next(err);
  }
};

export const getUserHistory = async (req, res, next) => {
  try {
    const data = await userService.getUserHistory(req.params.user_id);
    res.json({ message: "Riwayat reservasi", data });
  } catch (err) {
    next(err);
  }
};

export const getTotalPayment = async (req, res, next) => {
  try {
    const data = await userService.getTotalPayment(req.params.user_id);
    res.json({ message: "Total pembayaran user", data });
  } catch (err) {
    next(err);
  }
};

export const getPendingPayment = async (req, res, next) => {
  try {
    const data = await userService.getPendingPayment(req.params.user_id);
    res.json({ message: "Total pembayaran user", data });
  } catch (err) {
    next(err);
  }
};
