import { Router } from 'express';
import {
  getAllStations,
  getAvailableStations,
  getStationsByDateTime,
  updateStationStatus,
  getStationOverview
} from '../controllers/station.controller.js';
import { verifyToken, isUser, isAdmin } from '../middlewares/authMiddleware.js';

const router = Router();

router.get('/', verifyToken, getAllStations);
router.get('/available', verifyToken, isUser, getAvailableStations);
router.get('/available-by-time', verifyToken, isUser, getStationsByDateTime);
//Admin
router.put('/:station_id/status', verifyToken, isAdmin, updateStationStatus);
router.get('/overview', verifyToken, isAdmin, getStationOverview);

export default router;
