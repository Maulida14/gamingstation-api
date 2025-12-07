import { Router } from 'express';
import {
  addUser,
  getUserHistory,
  getTotalPayment,
  getPendingPayment
} from '../controllers/user.controller.js';

import { verifyToken, isUser, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.post('/', addUser);
router.get('/:user_id/history', verifyToken, isUser, getUserHistory);
router.get('/:user_id/total-payment', verifyToken, isUser, getTotalPayment);
router.get('/:user_id/pending-payment', verifyToken, isUser, getPendingPayment);

export default router;
