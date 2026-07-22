# Home Tutor Management System (MERN Stack Project)

Welcome to the **Home Tutor Management System** codebase! This application connects students with local verified home tutors. It features a separated frontend and backend architecture, specifically designed to help students learn the MERN stack using **React.js**, **Express.js**, and **MongoDB**.

---

## Codebase Architecture
- **`backend/`**: Node.js & Express.js REST API with MongoDB Mongoose models, CORS, token authentication, and seed scripting.
- **`frontend/`**: Modern React.js single-page application built with **Vite**, **Bootstrap 5**, **React Router DOM**, and **Context API**.

---

## 🛠️ Step 1: Backend Installation & Setup

1. Open your terminal and navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install backend dependencies:
   ```bash
   npm install
   ```

3. **Database Setup**:
   Ensure you have **MongoDB Server** running on your local machine (standard port `27017`).
   Alternatively, you can configure your connection string to point to a **MongoDB Atlas** cluster inside `.env`.

4. **Environment Variables**:
   Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   If needed, open `.env` and replace `MONGO_URI` with your connection string.

5. **Start the API Server**:
   ```bash
   npm run dev
   ```
   *Expected Output*:
   ```text
   Server running on port 5000
   MongoDB Connected: 127.0.0.1
   Admin user check: Admin already exists.
   ```
   *Note*: The backend automatically seeds a default Admin account on server start:
   - **Admin Email**: `admin@tutor.com`
   - **Admin Password**: `admin123`

---

## 🌐 Step 2: Frontend Installation & Setup

1. Open a new terminal tab/window and navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install React application dependencies:
   ```bash
   npm install
   ```

3. **Start the React Development Server**:
   ```bash
   npm run dev
   ```
   *Expected Output*:
   Vite will start the dev server, typically on `http://localhost:5173`. Open this URL in your web browser.

---

## 🚀 Step 3: Verify Core Application Flow

Follow this sequence to test the entire application flow:

1. **Student Registration**:
   - Go to the website register page (`/register`).
   - Register a student account (e.g., `student@test.com`).
   
2. **Teacher Registration**:
   - Register a teacher account (e.g., `teacher@test.com`) with subjects, rate, and availability details.
   - *Note*: Newly registered teachers are set to **Pending** status by default and cannot be assigned or searched.

3. **Admin Approval**:
   - Go to `/login`, select **Admin**, and log in using the pre-seeded admin credentials:
     - **Email**: `admin@tutor.com`
     - **Password**: `admin123`
   - Navigate to the **Manage Teachers** tab.
   - Approve the registered teacher.

4. **Submit Tutor Request**:
   - Log in as the registered **Student** (`student@test.com`).
   - Navigate to **Request Tutor** in the sidebar.
   - Fill in subject, schedule, rate, and click **Submit Tuition Request**.

5. **Admin Assigns Tutor**:
   - Log back in as **Admin** (`admin@tutor.com`).
   - Navigate to the **Tutor Requests** tab.
   - Find the student's request, choose the approved teacher from the dropdown, and click **Assign**.

6. **View Assignment (Teacher & Student)**:
   - Log in as **Teacher** (`teacher@test.com`). You will see the student listed under your **Assigned Students** table on the dashboard with contact info.
   - Log in as **Student** (`student@test.com`). Under **Assigned Tutor**, you will now see the tutor's full details (bio, rate, mobile).

7. **Submit & Moderate Feedback**:
   - Log in as **Student** (`student@test.com`), navigate to the **Feedbacks** tab, choose the assigned tutor, write a rating and review comments, and click **Send Feedback Review**.
   - Log in as **Admin** (`admin@tutor.com`), navigate to the **Feedbacks** tab, and toggle the switch to display this testimonial on the public website homepage.
