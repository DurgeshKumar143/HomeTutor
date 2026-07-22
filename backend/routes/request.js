import express from 'express';
import {
  createRequest,
  getStudentRequests,
  getStudentAssignedTutors,
  getTeacherAssignments,
  getAdminAllRequests,
  assignTeacher
} from '../controllers/requestController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, authorize('student'), createRequest);
router.get('/student/me', protect, authorize('student'), getStudentRequests);
router.get('/student/assigned-tutors', protect, authorize('student'), getStudentAssignedTutors);
router.get('/teacher/me', protect, authorize('teacher'), getTeacherAssignments);
router.get('/admin/all', protect, authorize('admin'), getAdminAllRequests);
router.put('/admin/assign/:id', protect, authorize('admin'), assignTeacher);

export default router;
