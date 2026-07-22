import express from 'express';
import {
  createFeedback,
  getPublicFeedbacks,
  getAdminAllFeedbacks,
  toggleFeedbackVisibility
} from '../controllers/feedbackController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, authorize('student'), createFeedback);
router.get('/public', getPublicFeedbacks);
router.get('/admin/all', protect, authorize('admin'), getAdminAllFeedbacks);
router.put('/admin/toggle/:id', protect, authorize('admin'), toggleFeedbackVisibility);

export default router;
