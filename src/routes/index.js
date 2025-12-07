import { Router } from 'express';
import auth from './auth.route.js';
import user from './user.route.js';
import reservation from './reservation.route.js';
import station from './station.route.js';
import schedule from './schedule.route.js';
import income from './income.route.js';

const router = Router();

router.use('/auth', auth);
router.use('/user', user);
router.use('/reservation', reservation);
router.use('/stations', station);
router.use('/schedules', schedule);
router.use('/income', income);

export default router;