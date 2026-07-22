import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const AssignedTutor = () => {
  const { token, logout, showToast } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add('dashboard-body');

    fetch(`${API_URL}/requests/student/assigned-tutors`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setAssignments(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        showToast('Error loading assigned tutors.', 'error');
        setLoading(false);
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
              <span class="fw-bold">HomeTutor</span>
            </Link>
          </div>
          <div className="position-sticky pt-2">
            <Link className="sidebar-link" to="/student">
              <i className="bi bi-speedometer2"></i> Dashboard
            </Link>
            <Link className="sidebar-link" to="/student/profile">
              <i className="bi bi-person-circle"></i> My Profile
            </Link>
            <Link className="sidebar-link" to="/student/request">
              <i className="bi bi-search"></i> Request Tutor
            </Link>
            <Link className="sidebar-link active" to="/student/assigned">
              <i className="bi bi-person-check-fill"></i> Assigned Tutor
            </Link>
            <Link className="sidebar-link" to="/student/feedback">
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
              <h1 className="h2 fw-bold text-white">Your Assigned Tutors</h1>
              <p className="text-muted small">View contacts, credentials, and bios of tutors allocated to you</p>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : (
            <div className="row">
              {assignments.length > 0 ? (
                assignments.map((req) => {
                  const tutor = req.assignedTeacherId;
                  if (!tutor) return null;
                  return (
                    <div key={req._id} className="col-md-6 mb-4">
                      <div className="card glass-card">
                        <div className="card-body p-4">
                          <h5 className="fw-bold mb-1">{tutor.name}</h5>
                          <span className="badge bg-primary mb-3">Assigned for {req.subject}</span>
                          <p className="mb-1"><strong>Email:</strong> {tutor.email}</p>
                          <p className="mb-1"><strong>Mobile:</strong> {tutor.mobile}</p>
                          <p className="mb-1"><strong>Qualification:</strong> {tutor.qualification}</p>
                          <p className="mb-1"><strong>Schedule:</strong> {tutor.schedule || 'Flexible'}</p>
                          <p className="mb-3"><strong>Tutor Bio:</strong> {tutor.bio || 'Highly dedicated home tutor.'}</p>
                          <button
                            onClick={() => navigate(`/student/feedback?tutorId=${tutor._id}`)}
                            className="btn btn-premium-primary btn-sm"
                          >
                            Leave Review
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="col-12 text-center text-muted py-5">
                  <p>No tutors have been assigned to your requests yet.</p>
                </div>
              )}
            </div>
          )}
        </main>

      </div>
    </div>
  );
};

export default AssignedTutor;
