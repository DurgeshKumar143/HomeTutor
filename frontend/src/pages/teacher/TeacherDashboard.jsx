import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const TeacherDashboard = () => {
  const { user, token, logout, showToast } = useAuth();
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    document.body.classList.add('dashboard-body');

    // Fetch teacher assignments
    fetch(`${API_URL}/requests/teacher/me`, {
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
        showToast('Error loading assignments.', 'error');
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
            <Link className="sidebar-link active" to="/teacher">
              <i className="bi bi-speedometer2"></i> Dashboard
            </Link>
            <Link className="sidebar-link" to="/teacher/profile">
              <i className="bi bi-person-circle"></i> My Profile
            </Link>
            <hr className="border-secondary mx-3 my-4" />
            <button onClick={logout} className="btn btn-premium-primary btn-sm mx-3 w-75 mt-2">Logout</button>
          </div>
        </nav>

        {/* Main Content */}
        <main className="col-md-9 ms-sm-auto col-lg-10 px-md-4 py-4" style={{ marginLeft: '16.666667%' }}>
          <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom border-secondary">
            <div>
              <h1 className="h2 fw-bold text-white">Teacher Dashboard</h1>
              <p className="text-muted small">Welcome, <span className="fw-bold text-primary">{user?.name}</span>! Review your current tutoring classes.</p>
            </div>
          </div>

          {/* Stats Card */}
          <div className="row g-4 mb-4">
            <div className="col-sm-6 col-lg-4">
              <div className="card glass-card text-center py-4">
                <div className="card-body">
                  <div className="fs-1 text-primary mb-2"><i className="bi bi-people-fill"></i></div>
                  <h6 className="text-white-50">Assigned Students</h6>
                  <h2 className="fw-bold mb-0">{assignments.length}</h2>
                </div>
              </div>
            </div>
          </div>

          {/* Assigned Students Table */}
          <div className="card glass-card border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Your Tuition Classes & Students</h5>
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
                        <th>Subject</th>
                        <th>Preferred Schedule</th>
                        <th>Contact Info</th>
                      </tr>
                    </thead>
                    <tbody>
                      {assignments.length > 0 ? (
                        assignments.map((assign, idx) => {
                          const student = assign.studentId;
                          return (
                            <tr key={assign._id}>
                              <td>{idx + 1}</td>
                              <td>{assign.studentName}</td>
                              <td>{assign.subject}</td>
                              <td>{assign.preferredTime}</td>
                              <td>{student ? student.mobile : 'N/A'}</td>
                            </tr>
                          );
                        })
                      ) : (
                        <tr>
                          <td colSpan="5" className="text-center text-muted">No assigned students found.</td>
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

export default TeacherDashboard;
