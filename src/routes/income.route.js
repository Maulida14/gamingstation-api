import { Router } from 'express';
import {
  getDailyIncome,
  getTotalIncome,
  getDailyIncomeSummary
} from '../controllers/income.controller.js';
import { verifyToken, isUser, isAdmin } from '../middlewares/authMiddleware.js';


const router = Router();

router.get('/daily', verifyToken, isAdmin, getDailyIncome);
router.get('/total', verifyToken, isAdmin, getTotalIncome);
router.get('/daily-summary', verifyToken, isAdmin, getDailyIncomeSummary);

export default router;
