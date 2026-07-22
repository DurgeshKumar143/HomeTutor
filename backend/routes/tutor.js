import express from 'express';
import {
  getApprovedTutors,
  getTutorById,
  getAdminTeachers,
  getAdminStudents,
  updateTeacherStatus,
  deleteUser
} from '../controllers/tutorController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getApprovedTutors);
router.get('/:id', getTutorById);
router.get('/admin/all', protect, authorize('admin'), getAdminTeachers);
router.get('/admin/students', protect, authorize('admin'), getAdminStudents);
router.put('/admin/status/:id', protect, authorize('admin'), updateTeacherStatus);
router.delete('/admin/user/:id', protect, authorize('admin'), deleteUser);

export default router;
