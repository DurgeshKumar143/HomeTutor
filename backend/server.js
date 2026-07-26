import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import connectDB from './config/db.js';
import User from './models/User.js';
import authRoutes from './routes/auth.js';
import tutorRoutes from './routes/tutor.js';
import requestRoutes from './routes/request.js';
import feedbackRoutes from './routes/feedback.js';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
app.use(express.json());
app.use(cookieParser());

// Seed Default Admin User
const seedAdmin = async () => {
  try {
    const adminEmail = 'admin@tutor.com';
    const adminExists = await User.findOne({ email: adminEmail, role: 'admin' });

    if (!adminExists) {
      console.log('Seeding default Admin user...');
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('admin123', salt);

      const defaultAdmin = new User({
        name: 'System Admin',
        email: adminEmail,
        mobile: '1234567890',
        password: hashedPassword,
        role: 'admin',
        status: 'approved'
      });

      await defaultAdmin.save();
      console.log('Default Admin user successfully seeded! (admin@tutor.com / admin123)');
    } else {
      console.log('Admin user check: Admin already exists.');
    }
  } catch (error) {
    console.error('Error seeding admin user:', error.message);
  }
};
seedAdmin();

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/tutors', tutorRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/feedbacks', feedbackRoutes);

// Basic health check route
app.get('/', (req, res) => {
  res.send('Home Tutor Management System API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running in mode on port ${PORT}`);
});
