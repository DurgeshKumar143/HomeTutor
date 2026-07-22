import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const FeedbackModeration = () => {
  const { logout, token, showToast } = useAuth();
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedbacks = () => {
    setLoading(true);
    fetch(`${API_URL}/feedbacks/admin/all`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFeedbacks(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        showToast('Error loading feedback reviews.', 'error');
        setLoading(false);
      });
  };

  useEffect(() => {
    document.body.classList.add('dashboard-body');
    fetchFeedbacks();
    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const handleToggle = async (feedbackId) => {
    try {
      const res = await fetch(`${API_URL}/feedbacks/admin/toggle/${feedbackId}`, {
        method: 'PUT',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        fetchFeedbacks();
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error modifying feedback settings.', 'error');
    }
  };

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
            <Link className="sidebar-link" to="/admin">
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
            <Link className="sidebar-link active" to="/admin/feedback">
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
              <h1 className="h2 fw-bold text-white">System Feedbacks & Testimonials</h1>
              <p className="text-muted small">Moderate review comments and toggle visibility on the public website home page</p>
            </div>
          </div>

          <div className="card glass-card border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Submitted Student Reviews</h5>
              {loading ? (
                <div className="text-center py-4">
                  <div className="spinner-border text-primary" role="status"></div>
                </div>
              ) : (
                <div className="table-responsive">
                  <table className="table table-dark table-hover align-middle">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Student Name</th>
                        <th>Tutor Reviewed</th>
                        <th>Rating</th>
                        <th>Comment Message</th>
                        <th>Show on Home Page</th>
                      </tr>
                    </thead>
                    <tbody>
                      {feedbacks.length > 0 ? (
                        feedbacks.map((fb, idx) => (
                          <tr key={fb._id}>
                            <td>{idx + 1}</td>
                            <td>{fb.studentName}</td>
                            <td>{fb.tutorName || 'General Website'}</td>
                            <td>{'⭐'.repeat(fb.rating)}</td>
                            <td>{fb.message}</td>
                            <td>
                              <div className="form-check form-switch">
                                <input
                                  className="form-check-input"
                                  type="checkbox"
                                  role="switch"
                                  id={`switch-${fb._id}`}
                                  checked={fb.showOnHome}
                                  onChange={() => handleToggle(fb._id)}
                                />
                                <label className="form-check-label small" htmlFor={`switch-${fb._id}`}>
                                  {fb.showOnHome ? 'Visible' : 'Hidden'}
                                </label>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="6" className="text-center text-muted">No feedback records found.</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default FeedbackModeration;
