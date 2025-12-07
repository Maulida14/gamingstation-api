import { Router } from 'express';
import { getAllSchedules } from '../controllers/schedule.controller.js';
import { verifyToken, isUser, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', verifyToken, getAllSchedules);

export default router;
