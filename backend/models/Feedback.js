import mongoose from 'mongoose';

const FeedbackSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  studentName: {
    type: String,
    required: true
  },
  tutorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  tutorName: {
    type: String,
    default: ''
  },
  rating: {
    type: Number,
    required: [true, 'Rating is required'],
    min: 1,
    max: 5
  },
  message: {
    type: String,
    required: [true, 'Message/Comment is required'],
    trim: true
  },
  showOnHome: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Feedback', FeedbackSchema);
