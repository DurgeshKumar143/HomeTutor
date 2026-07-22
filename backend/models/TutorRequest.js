import mongoose from 'mongoose';

const TutorRequestSchema = new mongoose.Schema({
  studentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  studentName: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    required: [true, 'Subject is required'],
    trim: true
  },
  preferredTime: {
    type: String,
    required: [true, 'Preferred time is required'],
    trim: true
  },
  rateOffered: {
    type: Number,
    required: [true, 'Rate offered is required']
  },
  status: {
    type: String,
    enum: ['pending', 'assigned', 'rejected'],
    default: 'pending'
  },
  assignedTeacherId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  assignedTeacherName: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model('TutorRequest', TutorRequestSchema);
