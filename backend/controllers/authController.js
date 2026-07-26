import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

// @desc    Register a new Student or Teacher
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res) => {
  try {
    const {
      name,
      email,
      mobile,
      password,
      role,
      class: studentClass,
      address,
      qualification,
      subjects,
      location,
      rate,
      availability,
      schedule,
      bio
    } = req.body;

    // Check if user exists
    let user = await User.findOne({ email });
    if (user) {
      return res.status(400).json({ success: false, message: 'Email already registered.' });
    }

    if (!['teacher', 'student'].includes(role)) {
      return res.status(400).json({ success: false, message: 'Invalid role registration. Only teacher and student roles are allowed.' });
    }

    // Encrypt password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Build user object
    const userFields = {
      name,
      email,
      mobile,
      password: hashedPassword,
      role
    };

    if (role === 'student') {
      userFields.class = studentClass || '';
      userFields.address = address || '';
    } else if (role === 'teacher') {
      userFields.qualification = qualification || '';
      userFields.subjects = Array.isArray(subjects)
        ? subjects
        : subjects ? subjects.split(',').map(s => s.trim()) : [];
      userFields.location = location || '';
      userFields.rate = Number(rate) || 0;
      userFields.availability = availability || '';
      userFields.schedule = schedule || '';
      userFields.bio = bio || '';
      userFields.status = 'pending'; // Requires Admin approval
    }

    user = new User(userFields);
    await user.save();

    res.status(201).json({
      success: true,
      message: role === 'teacher'
        ? 'Registration successful! Your account is pending admin approval.'
        : 'Registration successful! You can now log in.'
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
};

// @desc    Login user (Admin, Teacher, Student)
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res) => {
  try {
    const { email, password, role } = req.body;

    if (!email || !password || !role) {
      return res.status(400).json({ success: false, message: 'Please provide email, password and role.' });
    }

    // Find user by email and role
    const user = await User.findOne({ email, role });
    if (!user) {
      return res.status(400).json({ success: false, message: 'Invalid credentials or role selection.' });
    }

    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: 'Invalid credentials.' });
    }

    // Check teacher status
    if (role === 'teacher' && user.status === 'pending') {
      return res.status(403).json({ success: false, message: 'Your account is pending admin approval.' });
    }
    if (role === 'teacher' && user.status === 'rejected') {
      return res.status(403).json({ success: false, message: 'Your account application was rejected by the admin.' });
    }

    // Generate JWT
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET || 'hometutor_secret_key_123',
      { expiresIn: '30d' }
    );

    // Set cookie
    res.cookie('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 30 * 24 * 60 * 60 * 1000 // 30 days
    });

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ success: false, message: 'Server error. Please try again later.' });
  }
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }
    res.json({ success: true, data: user });
  } catch (error) {
    console.error('Profile fetch error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
export const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found.' });
    }

    const {
      name,
      mobile,
      class: studentClass,
      address,
      qualification,
      subjects,
      location,
      rate,
      availability,
      schedule,
      bio
    } = req.body;

    // Update common fields
    if (name) user.name = name;
    if (mobile) user.mobile = mobile;

    // Role specific updates
    if (user.role === 'student') {
      if (studentClass) user.class = studentClass;
      if (address) user.address = address;
    } else if (user.role === 'teacher') {
      if (qualification) user.qualification = qualification;
      if (subjects) {
        user.subjects = Array.isArray(subjects)
          ? subjects
          : subjects.split(',').map(s => s.trim());
      }
      if (location) user.location = location;
      if (rate !== undefined) user.rate = Number(rate);
      if (availability) user.availability = availability;
      if (schedule) user.schedule = schedule;
      if (bio) user.bio = bio;
    }

    await user.save();
    res.json({ success: true, message: 'Profile updated successfully!', data: user });
  } catch (error) {
    console.error('Profile update error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Logout user / clear cookie
// @route   POST /api/auth/logout
// @access  Public
export const logout = async (req, res) => {
  res.cookie('token', '', {
    httpOnly: true,
    expires: new Date(0),
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax'
  });
  res.status(200).json({ success: true, message: 'Logged out successfully' });
};
