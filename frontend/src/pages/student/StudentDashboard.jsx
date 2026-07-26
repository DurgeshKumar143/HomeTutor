import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const StudentDashboard = () => {
  const { user, token, logout, showToast } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Set dashboard body layout style
    document.body.classList.add('dashboard-body');

    // Fetch requests
    fetch(`${API_URL}/requests/student/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setRequests(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        showToast('Error loading requests.', 'error');
        setLoading(false);
      });

    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const totalRequests = requests.length;
  const pendingRequests = requests.filter((r) => r.status === 'pending').length;
  const assignedRequests = requests.filter((r) => r.status === 'assigned').length;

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
            <Link className="sidebar-link active" to="/student">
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
              <h1 className="h2 fw-bold text-white">Student Dashboard</h1>
              <p className="text-muted small">Welcome back, <span className="fw-bold text-primary">{user?.name}</span>! Manage your tuition requests.</p>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="row g-4 mb-4">
            <div className="col-sm-4">
              <div className="card glass-card text-center py-3">
                <div className="card-body">
                  <div className="fs-1 text-primary mb-2"><i className="bi bi-clipboard-data"></i></div>
                  <h6 className="text-white-50">Total Requests</h6>
                  <h2 className="fw-bold mb-0">{totalRequests}</h2>
                </div>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="card glass-card text-center py-3">
                <div className="card-body">
                  <div className="fs-1 text-warning mb-2"><i className="bi bi-hourglass-split"></i></div>
                  <h6 className="text-white-50">Pending Allocation</h6>
                  <h2 className="fw-bold mb-0">{pendingRequests}</h2>
                </div>
              </div>
            </div>
            <div className="col-sm-4">
              <div className="card glass-card text-center py-3">
                <div className="card-body">
                  <div className="fs-1 text-success mb-2"><i className="bi bi-person-check"></i></div>
                  <h6 className="text-white-50">Assigned Classes</h6>
                  <h2 className="fw-bold mb-0">{assignedRequests}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Requests Table */}
          <div className="card glass-card border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Your Tuition Request Log</h5>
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
                        <th>Subject</th>
                        <th>Preferred Schedule</th>
                        <th>Rate Offered</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.length > 0 ? (
                        requests.map((req, idx) => (
                          <tr key={req._id}>
                            <td>{idx + 1}</td>
                            <td>{req.subject}</td>
                            <td>{req.preferredTime}</td>
                            <td>₹{req.rateOffered}/hr</td>
                            <td>
                              <span className={`badge bg-${req.status === 'assigned' ? 'success' : req.status === 'pending' ? 'warning' : 'danger'}`}>
                                {req.status.toUpperCase()}
                              </span>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center text-muted">No tuition requests found.</td>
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

export default StudentDashboard;
