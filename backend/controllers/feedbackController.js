import Feedback from '../models/Feedback.js';
import User from '../models/User.js';

// @desc    Submit feedback (Student only)
// @route   POST /api/feedbacks
// @access  Private (Student)
export const createFeedback = async (req, res) => {
  try {
    const { rating, message, tutorId } = req.body;

    if (!rating || !message) {
      return res.status(400).json({ success: false, message: 'Please provide rating and message.' });
    }

    const student = await User.findById(req.user.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student account not found.' });
    }

    let tutorName = '';
    if (tutorId) {
      const tutor = await User.findById(tutorId);
      if (tutor) {
        tutorName = tutor.name;
      }
    }

    const feedback = new Feedback({
      studentId: req.user.id,
      studentName: student.name,
      tutorId: tutorId || null,
      tutorName: tutorName,
      rating: Number(rating),
      message
    });

    await feedback.save();

    res.status(201).json({
      success: true,
      message: 'Thank you for your feedback!',
      data: feedback
    });
  } catch (error) {
    console.error('Submit feedback error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all public feedbacks (testimonials)
// @route   GET /api/feedbacks/public
// @access  Public
export const getPublicFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find({ showOnHome: true }).sort({ createdAt: -1 }).limit(10);
    res.json({ success: true, count: feedbacks.length, data: feedbacks });
  } catch (error) {
    console.error('Fetch public feedback error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Get all feedbacks (Admin only)
// @route   GET /api/feedbacks/admin/all
// @access  Private (Admin)
export const getAdminAllFeedbacks = async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 });
    res.json({ success: true, count: feedbacks.length, data: feedbacks });
  } catch (error) {
    console.error('Admin fetch feedback error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};

// @desc    Toggle feedback testimonial visibility on public website (Admin only)
// @route   PUT /api/feedbacks/admin/toggle/:id
// @access  Private (Admin)
export const toggleFeedbackVisibility = async (req, res) => {
  try {
    const feedback = await Feedback.findById(req.params.id);
    if (!feedback) {
      return res.status(404).json({ success: false, message: 'Feedback not found.' });
    }

    feedback.showOnHome = !feedback.showOnHome;
    await feedback.save();

    res.json({
      success: true,
      message: `Feedback visibility updated. Now visible on homepage: ${feedback.showOnHome}`,
      data: feedback
    });
  } catch (error) {
    console.error('Toggle feedback visibility error:', error);
    res.status(500).json({ success: false, message: 'Server error.' });
  }
};
