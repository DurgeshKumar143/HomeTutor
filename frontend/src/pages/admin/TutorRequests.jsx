import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const TutorRequests = () => {
  const { logout, token, showToast } = useAuth();
  const [requests, setRequests] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTutors, setSelectedTutors] = useState({});

  const fetchData = async () => {
    setLoading(true);
    const headers = { 'Authorization': `Bearer ${token}` };
    
    try {
      const [requestsRes, teachersRes] = await Promise.all([
        fetch(`${API_URL}/requests/admin/all`, { headers }),
        fetch(`${API_URL}/tutors`, { headers })
      ]);

      const requestsData = await requestsRes.json();
      const teachersData = await teachersRes.json();

      if (requestsData.success) setRequests(requestsData.data);
      if (teachersData.success) setTeachers(teachersData.data);
    } catch (err) {
      console.error(err);
      showToast('Error loading requests allocation data.', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    document.body.classList.add('dashboard-body');
    fetchData();
    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const handleSelectTeacher = (requestId, teacherId) => {
    setSelectedTutors(prev => ({
      ...prev,
      [requestId]: teacherId
    }));
  };

  const handleAssign = async (requestId) => {
    const teacherId = selectedTutors[requestId];
    if (!teacherId) {
      showToast('Please select a teacher to assign.', 'warning');
      return;
    }

    try {
      const res = await fetch(`${API_URL}/requests/admin/assign/${requestId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ teacherId })
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        fetchData();
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error allocating tutor.', 'error');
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
            <Link className="sidebar-link active" to="/admin/requests">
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
              <h1 className="h2 fw-bold text-white">Tutor Assignment Allocations</h1>
              <p className="text-muted small">Select and assign approved local subject tutors to student tuition requests</p>
            </div>
          </div>

          <div className="card glass-card border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">Active Tuition Requests</h5>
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
                        <th>Subject Needed</th>
                        <th>Time Needed</th>
                        <th>Rate Offered</th>
                        <th>Status</th>
                        <th>Assign Tutor Profile</th>
                      </tr>
                    </thead>
                    <tbody>
                      {requests.length > 0 ? (
                        requests.map((req, idx) => (
                          <tr key={req._id}>
                            <td>{idx + 1}</td>
                            <td>{req.studentName}</td>
                            <td>{req.subject}</td>
                            <td>{req.preferredTime}</td>
                            <td>${req.rateOffered}/hr</td>
                            <td>
                              <span className={`badge bg-${req.status === 'assigned' ? 'success' : 'warning'}`}>
                                {req.status.toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <div className="d-flex gap-2">
                                <select
                                  className="form-select form-select-sm"
                                  style={{ maxWidth: '200px' }}
                                  value={selectedTutors[req._id] || req.assignedTeacherId || ''}
                                  onChange={(e) => handleSelectTeacher(req._id, e.target.value)}
                                  disabled={req.status === 'assigned'}
                                >
                                  <option value="">-- Choose Tutor --</option>
                                  {teachers.map(tutor => (
                                    <option key={tutor._id} value={tutor._id}>
                                      {tutor.name} ({tutor.subjects.join(', ')})
                                    </option>
                                  ))}
                                </select>
                                <button
                                  onClick={() => handleAssign(req._id)}
                                  className="btn btn-sm btn-primary py-1 px-3"
                                  disabled={req.status === 'assigned'}
                                >
                                  Assign
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center text-muted">No tutor requests submitted.</td>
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

export default TutorRequests;
