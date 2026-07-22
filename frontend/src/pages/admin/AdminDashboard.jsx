import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const AdminDashboard = () => {
  const { logout, token, showToast } = useAuth();
  
  const [numTeachers, setNumTeachers] = useState(0);
  const [numStudents, setNumStudents] = useState(0);
  const [numRequests, setNumRequests] = useState(0);
  const [numFeedbacks, setNumFeedbacks] = useState(0);

  useEffect(() => {
    document.body.classList.add('dashboard-body');

    // Fetch dashboard numbers concurrently
    const headers = { 'Authorization': `Bearer ${token}` };
    Promise.all([
      fetch(`${API_URL}/tutors/admin/all`, { headers }).then(r => r.json()),
      fetch(`${API_URL}/tutors/admin/students`, { headers }).then(r => r.json()),
      fetch(`${API_URL}/requests/admin/all`, { headers }).then(r => r.json()),
      fetch(`${API_URL}/feedbacks/admin/all`, { headers }).then(r => r.json())
    ])
      .then(([teachers, students, requests, feedbacks]) => {
        if (teachers.success) setNumTeachers(teachers.count);
        if (students.success) setNumStudents(students.count);
        if (requests.success) setNumRequests(requests.count);
        if (feedbacks.success) setNumFeedbacks(feedbacks.count);
      })
      .catch((err) => {
        console.error(err);
        showToast('Error loading metrics data.', 'error');
      });

    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  return (
    <div className="container-fluid">
      <div className="row">
        
        {/* Sidebar */}
        <nav className="col-md-3 col-lg-2 d-md-block sidebar collapse px-0 position-fixed">
          <div className="p-4 border-bottom border-secondary mb-3">
            <Link className="navbar-brand text-gradient d-flex align-items-center gap-2" to="/">
              <i className="bi bi-book-half fs-3 text-primary"></i>
              <span className="fw-bold">HomeTutor</span>
            </Link>
          </div>
          <div className="position-sticky pt-2">
            <Link className="sidebar-link active" to="/admin">
              <i className="bi bi-speedometer2"></i> Dashboard
            </Link>
            <Link className="sidebar-link" to="/admin/teachers">
              <i className="bi bi-person-workspace"></i> Manage Teachers
            </Link>
            <Link className="sidebar-link" to="/admin/students">
              <i className="bi bi-mortarboard-fill"></i> Manage Students
            </Link>
            <Link className="sidebar-link" to="/admin/requests">
              <i className="bi bi-clipboard-data"></i> Tutor Requests
            </Link>
            <Link className="sidebar-link" to="/admin/feedback">
              <i className="bi bi-chat-left-heart"></i> Feedbacks
            </Link>
            <hr className="border-secondary mx-3 my-4" />
            <button onClick={logout} className="btn btn-premium-primary btn-sm mx-3 w-75 mt-2">Logout</button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4" style={{ marginLeft: '16.666667%' }}>
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom border-secondary">
            <div>
              <h1 className="h2 fw-bold text-white">System Administration Dashboard</h1>
              <p className="text-muted small">Overview of users, tutor allocations, and reviews</p>
            </div>
            <div className="badge bg-primary px-3 py-2">Role: Super Admin</div>
          </div>

          {/* Metrics */}
          <div className="row g-4 mb-4">
            <div className="col-sm-6 col-lg-3">
              <div className="card glass-card">
                <div className="card-body p-4 text-center">
                  <div className="fs-1 text-primary mb-2"><i className="bi bi-person-workspace"></i></div>
                  <h6 className="text-white-50">Total Teachers</h6>
                  <h2 className="fw-bold mb-0">{numTeachers}</h2>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="card glass-card">
                <div className="card-body p-4 text-center">
                  <div className="fs-1 text-secondary mb-2"><i className="bi bi-mortarboard-fill"></i></div>
                  <h6 className="text-white-50">Total Students</h6>
                  <h2 className="fw-bold mb-0">{numStudents}</h2>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="card glass-card">
                <div className="card-body p-4 text-center">
                  <div className="fs-1 text-accent mb-2"><i className="bi bi-clipboard-data"></i></div>
                  <h6 className="text-white-50">Tutor Requests</h6>
                  <h2 className="fw-bold mb-0">{numRequests}</h2>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-lg-3">
              <div className="card glass-card">
                <div className="card-body p-4 text-center">
                  <div className="fs-1 text-success mb-2"><i className="bi bi-chat-left-heart"></i></div>
                  <h6 className="text-white-50">System Feedbacks</h6>
                  <h2 className="fw-bold mb-0">{numFeedbacks}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Nav Shortcuts */}
          <div className="card glass-card mb-4 border-0">
            <div className="card-body p-4">
              <h4 className="fw-bold text-white mb-3">Quick Navigation Shortcut Links</h4>
              <div className="row g-3">
                <div className="col-md-4">
                  <div className="p-3 border border-secondary rounded-3 text-center">
                    <h6>Review Applications</h6>
                    <p class="small text-muted">Approve or reject new teacher registration profiles</p>
                    <Link to="/admin/teachers" className="btn btn-outline-primary btn-sm mt-2">Manage Teachers</Link>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 border border-secondary rounded-3 text-center">
                    <h6>Allocate Tutors</h6>
                    <p class="small text-muted">Assign verified teacher profiles to student requests</p>
                    <Link to="/admin/requests" className="btn btn-outline-primary btn-sm mt-2">View Requests</Link>
                  </div>
                </div>
                <div className="col-md-4">
                  <div className="p-3 border border-secondary rounded-3 text-center">
                    <h6>Manage Testimonials</h6>
                    <p class="small text-muted">Toggle public reviews displayed on landing pages</p>
                    <Link to="/admin/feedback" className="btn btn-outline-primary btn-sm mt-2">Manage Feedback</Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default AdminDashboard;
