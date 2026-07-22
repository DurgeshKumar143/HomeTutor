import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  mobile: {
    type: String,
    required: [true, 'Mobile number is required'],
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required']
  },
  role: {
    type: String,
    enum: ['admin', 'teacher', 'student'],
    required: true
  },
  
  // Student specific fields
  class: {
    type: String,
    trim: true
  },
  address: {
    type: String,
    trim: true
  },
  
  // Teacher/Tutor specific fields
  qualification: {
    type: String,
    trim: true
  },
  subjects: {
    type: [String],
    default: []
  },
  location: {
    type: String,
    trim: true
  },
  rate: {
    type: Number,
    default: 0
  },
  availability: {
    type: String,
    trim: true
  },
  schedule: {
    type: String,
    trim: true
  },
  bio: {
    type: String,
    trim: true
  },
  status: {
    type: String,
    enum: ['pending', 'approved', 'rejected'],
    default: 'pending'
  },
  rating: {
    type: Number,
    default: 5.0
  }
}, {
  timestamps: true
});

export default mongoose.model('User', UserSchema);
