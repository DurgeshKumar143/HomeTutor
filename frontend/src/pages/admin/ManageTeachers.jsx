import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const ManageTeachers = () => {
  const { logout, token, showToast } = useAuth();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTeachers = () => {
    setLoading(true);
    fetch(`${API_URL}/tutors/admin/all`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTeachers(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        showToast('Error loading teachers.', 'error');
        setLoading(false);
      });
  };

  useEffect(() => {
    document.body.classList.add('dashboard-body');
    fetchTeachers();
    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const updateTeacherStatus = async (teacherId, status) => {
    try {
      const res = await fetch(`${API_URL}/tutors/admin/status/${teacherId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        fetchTeachers();
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error updating status.', 'error');
    }
  };

  const handleDelete = async (userId) => {
    if (!window.confirm('Are you sure you want to permanently delete this user account?')) return;

    try {
      const res = await fetch(`${API_URL}/tutors/admin/user/${userId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        fetchTeachers();
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error deleting account.', 'error');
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
            <Link className="sidebar-link active" to="/admin/teachers">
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
              <h1 className="h2 fw-bold text-white">Manage Teacher Registrations</h1>
              <p className="text-muted small">Review qualifications, subjects, and adjust approval status</p>
            </div>
          </div>

          <div className="card glass-card border-0">
            <div className="card-body p-4">
              <h5 className="fw-bold mb-3">All Teacher Accounts</h5>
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
                        <th>Name</th>
                        <th>Email</th>
                        <th>Mobile</th>
                        <th>Qualification</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teachers.length > 0 ? (
                        teachers.map((teacher, idx) => (
                          <tr key={teacher._id}>
                            <td>{idx + 1}</td>
                            <td>{teacher.name}</td>
                            <td>{teacher.email}</td>
                            <td>{teacher.mobile}</td>
                            <td>{teacher.qualification}</td>
                            <td>
                              <span className={`badge bg-${teacher.status === 'approved' ? 'success' : teacher.status === 'pending' ? 'warning' : 'danger'}`}>
                                {teacher.status.toUpperCase()}
                              </span>
                            </td>
                            <td>
                              <button onClick={() => updateTeacherStatus(teacher._id, 'approved')} className="btn btn-sm btn-success py-1 px-2 me-1">Approve</button>
                              <button onClick={() => updateTeacherStatus(teacher._id, 'rejected')} className="btn btn-sm btn-warning py-1 px-2 me-1">Reject</button>
                              <button onClick={() => handleDelete(teacher._id)} className="btn btn-sm btn-danger py-1 px-2">Delete</button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="7" className="text-center text-muted">No teachers registered yet.</td>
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

export default ManageTeachers;
