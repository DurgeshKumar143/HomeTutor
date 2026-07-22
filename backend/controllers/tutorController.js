import User from '../models/User.js';

// @desc    Get all approved tutors with optional search filtering (public)
// @route   GET /api/tutors
// @access  Public
export const getApprovedTutors = async (req, res) => {
  try {
    const { subject, location, query } = req.query;
    
    // Filter by approved teachers
    const filter = { role: 'teacher', status: 'approved' };
    
    if (subject) {
      filter.subjects = { $in: [new RegExp(subject, 'i')] };
    }
    
    if (location) {
      filter.location = new RegExp(location, 'i');
    }
    
    if (query) {
      filter.$or = [
        { name: new RegExp(query, 'i') },
        { location: new RegExp(query, 'i') },
        { subjects: { $in: [new RegExp(query, 'i')] } }
      ];
    }

    const tutors = await User.find(filter).select('-password');
    res.json({ success: true, count: tutors.length, data: tutors });
  } catch (error) {
    console.error('Fetch approved tutors error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching tutors.' });
  }
};

// @desc    Get specific tutor by ID
// @route   GET /api/tutors/:id
// @access  Public
export const getTutorById = async (req, res) => {
  try {
    const tutor = await User.findOne({ _id: req.params.id, role: 'teacher' }).select('-password');
    if (!tutor) {
      return res.status(404).json({ success: false, message: 'Tutor not found.' });
    }
    res.json({ success: true, data: tutor });
  } catch (error) {
    console.error('Fetch tutor details error:', error);
    res.status(500).json({ success: false, message: 'Server error fetching tutor details.' });
  }
};

// @desc    Get all teachers (Admin only)
// @route   GET /api/tutors/admin/all
// @access  Private (Admin)
export const getAdminTeachers = async (req, res) => {
  try {
    const teachers = await User.find({ role: 'teacher' }).select('-password');
    res.json({ success: true, count: teachers.length, data: teachers });
  } catch (error) {
    console.error('Admin fetch teachers error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all students (Admin only)
// @route   GET /api/tutors/admin/students
// @access  Private (Admin)
export const getAdminStudents = async (req, res) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json({ success: true, count: students.length, data: students });
  } catch (error) {
    console.error('Admin fetch students error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Update teacher approval status (Admin only)
// @route   PUT /api/tutors/admin/status/:id
// @access  Private (Admin)
export const updateTeacherStatus = async (req, res) => {
  try {
    const { status } = req.body;
    if (!['pending', 'approved', 'rejected'].includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' });
    }

    const teacher = await User.findOneAndUpdate(
      { _id: req.params.id, role: 'teacher' },
      { status },
      { new: true }
    ).select('-password');

    if (!teacher) {
      return res.status(404).json({ success: false, message: 'Teacher not found.' });
    }

    res.json({
      success: true,
      message: `Teacher status successfully updated to '${status}'.`,
      data: teacher
    });
  } catch (error) {
    console.error('Admin update status error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Delete user account (Admin only)
// @route   DELETE /api/tutors/admin/user/:id
// @access  Private (Admin)
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({ success: true, message: `Account for ${user.name} was successfully deleted.` });
  } catch (error) {
    console.error('Admin delete user error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
