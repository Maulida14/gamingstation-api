import express from 'express';
import {
  addReservation,
  cancelReservation,
  processReservation,
  getPendingReservations,
  getReservationDetails,
} from '../controllers/reservation.controller.js';

import { verifyToken, isUser, isAdmin } from '../middlewares/authMiddleware.js';

const router = express.Router();

//User
router.post('/', verifyToken, isUser, addReservation);
router.post('/cancel', verifyToken, isUser, cancelReservation);

//Admin
router.post('/:reservation_id/process', verifyToken, isAdmin, processReservation);
router.get('/pending', verifyToken, isAdmin, getPendingReservations);
router.get('/details', verifyToken, isAdmin, getReservationDetails);

export default router;
