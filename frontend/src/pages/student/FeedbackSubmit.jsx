import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const FeedbackSubmit = () => {
  const { token, logout, showToast } = useAuth();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const [tutors, setTutors] = useState([]);
  const [selectedTutorId, setSelectedTutorId] = useState(searchParams.get('tutorId') || '');
  const [rating, setRating] = useState('5');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.classList.add('dashboard-body');

    // Fetch assigned tutors to populate select
    fetch(`${API_URL}/requests/student/assigned-tutors`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          const loadedTutors = data.data.map(req => req.assignedTeacherId).filter(t => t);
          setTutors(loadedTutors);
        }
      })
      .catch((err) => console.error(err));

    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/feedbacks`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          rating,
          message,
          tutorId: selectedTutorId || undefined
        })
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        setMessage('');
        setTimeout(() => {
          navigate('/student');
        }, 1500);
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error submitting feedback.', 'error');
    } finally {
      setSubmitting(false);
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
            <Link className="sidebar-link" to="/student">
              <i className="bi bi-speedometer2"></i> Dashboard
            </Link>
            <Link className="sidebar-link" to="/student/profile">
              <i className="bi bi-person-circle"></i> My Profile
            </Link>
            <Link className="sidebar-link" to="/student/request">
              <i className="bi bi-search"></i> Request Tutor
            </Link>
            <Link className="sidebar-link" to="/student/assigned">
              <i className="bi bi-person-check-fill"></i> Assigned Tutor
            </Link>
            <Link className="sidebar-link active" to="/student/feedback">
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
              <h1 className="h2 fw-bold text-white">Submit Feedback Review</h1>
              <p className="text-muted small">Share your tutor rating or general website comments with us</p>
            </div>
          </div>

          <div className="card glass-card border-0" style={{ maxWidth: '620px' }}>
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Feedback Review Form</h5>
              <form onSubmit={handleSubmit}>
                
                <div className="mb-3">
                  <label className="form-label text-white-50 small fw-semibold">Select Target (Tutor / Platform)</label>
                  <select
                    className="form-select glass-input"
                    value={selectedTutorId}
                    onChange={(e) => setSelectedTutorId(e.target.value)}
                  >
                    <option value="">General Platform Feedback</option>
                    {tutors.map(tutor => (
                      <option key={tutor._id} value={tutor._id}>
                        Tutor: {tutor.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label text-white-50 small fw-semibold">Rating Score</label>
                  <select
                    className="form-select glass-input"
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    required
                  >
                    <option value="5">⭐⭐⭐⭐⭐ (5 - Excellent)</option>
                    <option value="4">⭐⭐⭐⭐ (4 - Very Good)</option>
                    <option value="3">⭐⭐⭐ (3 - Average)</option>
                    <option value="2">⭐⭐ (2 - Poor)</option>
                    <option value="1">⭐ (1 - Unacceptable)</option>
                  </select>
                </div>

                <div className="mb-4">
                  <label className="form-label text-white-50 small fw-semibold">Review / Comment Message</label>
                  <textarea
                    className="form-control glass-input"
                    rows="4"
                    placeholder="Detail your tutoring experience here..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-premium-primary w-100 py-2.5" disabled={submitting}>
                  {submitting ? 'Submitting review...' : 'Send Feedback Review'}
                </button>
              </form>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default FeedbackSubmit;
