import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const RequestTutor = () => {
  const { token, logout, showToast } = useAuth();
  const navigate = useNavigate();

  const [subject, setSubject] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [rateOffered, setRateOffered] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    document.body.classList.add('dashboard-body');

    // Retrieve pending tutor values
    const pendingTutorId = localStorage.getItem('pendingTutorId');
    const pendingTutorName = localStorage.getItem('pendingTutorName');

    if (pendingTutorId && pendingTutorName) {
      setSubject('General Tuition');
      setPreferredTime('Evenings');
      setRateOffered('30');
      showToast(`Requesting tutor: ${pendingTutorName}. Fill details and submit.`);
    }

    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const res = await fetch(`${API_URL}/requests`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ subject, preferredTime, rateOffered })
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        
        // Clean pending tutor storage references
        localStorage.removeItem('pendingTutorId');
        localStorage.removeItem('pendingTutorName');

        setTimeout(() => {
          navigate('/student');
        }, 1500);
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error submitting tuition request.', 'error');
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
            <Link className="sidebar-link active" to="/student/request">
              <i className="bi bi-search"></i> Request Tutor
            </Link>
            <Link className="sidebar-link" to="/student/assigned">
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
              <h1 className="h2 fw-bold text-white">Submit Tutor Request</h1>
              <p className="text-muted small">Post a tuition requirement. Tutors will be matched by the system administrator</p>
            </div>
          </div>

          <div className="card glass-card border-0" style={{ maxWidth: '600px' }}>
            <div className="card-body p-4">
              <h5 className="fw-bold mb-4">Request Tuition Details</h5>
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label text-white-50 small fw-semibold">Subject / Field of Study</label>
                  <input
                    type="text"
                    className="form-control glass-input"
                    placeholder="e.g. Physics, Algebra"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label text-white-50 small fw-semibold">Preferred Schedule Slots / Timing</label>
                  <input
                    type="text"
                    className="form-control glass-input"
                    placeholder="e.g. Mon-Wed-Fri 4 PM - 6 PM"
                    value={preferredTime}
                    onChange={(e) => setPreferredTime(e.target.value)}
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label text-white-50 small fw-semibold">Hourly Rate Offered (₹)</label>
                  <input
                    type="number"
                    className="form-control glass-input"
                    placeholder="e.g. 500"
                    value={rateOffered}
                    onChange={(e) => setRateOffered(e.target.value)}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-premium-primary w-100 py-2.5" disabled={submitting}>
                  {submitting ? 'Submitting request...' : 'Submit Tuition Request'}
                </button>
              </form>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default RequestTutor;
