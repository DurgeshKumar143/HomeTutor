import TutorRequest from '../models/TutorRequest.js';
import User from '../models/User.js';

// @desc    Submit a new tuition request (Student only)
// @route   POST /api/requests
// @access  Private (Student)
export const createRequest = async (req, res) => {
  try {
    const { subject, preferredTime, rateOffered } = req.body;

    if (!subject || !preferredTime || !rateOffered) {
      return res.status(400).json({ success: false, message: 'Please provide subject, preferred time, and rate.' });
    }

    const student = await User.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student account not found.' });
    }

    const newRequest = new TutorRequest({
      studentId: req.user.id,
      studentName: student.name,
      subject,
      preferredTime,
      rateOffered: Number(rateOffered)
    });

    await newRequest.save();

    res.status(201).json({
      success: true,
      message: 'Tuition request submitted successfully! Admin will assign a tutor shortly.',
      data: newRequest
    });
  } catch (error) {
    console.error('Submit request error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all requests of the logged-in student
// @route   GET /api/requests/student/me
// @access  Private (Student)
export const getStudentRequests = async (req, res) => {
  try {
    const requests = await TutorRequest.find({ studentId: req.user.id }).sort({ createdAt: -1 });
    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    console.error('Fetch student requests error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all assigned teachers for a student
// @route   GET /api/requests/student/assigned-tutors
// @access  Private (Student)
export const getStudentAssignedTutors = async (req, res) => {
  try {
    const assignments = await TutorRequest.find({
      studentId: req.user.id,
      status: 'assigned'
    }).populate('assignedTeacherId', '-password');

    res.json({ success: true, data: assignments });
  } catch (error) {
    console.error('Fetch student assigned tutors error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all assigned students/classes for a teacher
// @route   GET /api/requests/teacher/me
// @access  Private (Teacher)
export const getTeacherAssignments = async (req, res) => {
  try {
    const assignments = await TutorRequest.find({
      assignedTeacherId: req.user.id,
      status: 'assigned'
    }).populate('studentId', '-password');

    res.json({ success: true, count: assignments.length, data: assignments });
  } catch (error) {
    console.error('Fetch teacher assignments error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all tutor requests (Admin only)
// @route   GET /api/requests/admin/all
// @access  Private (Admin)
export const getAdminAllRequests = async (req, res) => {
  try {
    const requests = await TutorRequest.find().sort({ createdAt: -1 });
    res.json({ success: true, count: requests.length, data: requests });
  } catch (error) {
    console.error('Admin fetch requests error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Assign a teacher to a tutor request (Admin only)
// @route   PUT /api/requests/admin/assign/:id
// @access  Private (Admin)
export const assignTeacher = async (req, res) => {
  try {
    const { teacherId } = req.body;
    if (!teacherId) {
      return res.status(400).json({ success: false, message: 'Please provide teacher ID.' });
    }

    const teacher = await User.findOne({ _id: teacherId, role: 'teacher' });
    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found.' });
    }
    if (teacher.status !== 'approved') {
      return res.status(400).json({ success: false, message: 'Cannot assign a pending or rejected teacher.' });
    }

    const tutorRequest = await TutorRequest.findById(req.params.id);
    if (!tutorRequest) {
      return res.status(404).json({ success: false, message: 'Tuition request not found.' });
    }

    tutorRequest.status = 'assigned';
    tutorRequest.assignedTeacherId = teacher._id;
    tutorRequest.assignedTeacherName = teacher.name;

    await tutorRequest.save();

    res.json({
      success: true,
      message: `Tutor ${teacher.name} has been assigned to request for ${tutorRequest.subject} successfully.`,
      data: tutorRequest
    });
  } catch (error) {
    console.error('Assign tutor error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
