import express from 'express';
import { protect } from '../middleware/auth.js';
import { reportCrime, myReports } from '../controllers/crimeController.js';
const router = express.Router();

router.post('/report', protect, reportCrime);
router.get('/my-reports', protect, myReports);

export default router;
