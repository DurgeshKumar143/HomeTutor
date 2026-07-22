import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth, API_URL } from '../../context/AuthContext';

const TeacherProfile = () => {
  const { token, logout, login, showToast } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [qualification, setQualification] = useState('');
  const [subjects, setSubjects] = useState('');
  const [location, setLocation] = useState('');
  const [rate, setRate] = useState(0);
  const [availability, setAvailability] = useState('Evenings');
  const [schedule, setSchedule] = useState('');
  const [bio, setBio] = useState('');
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    document.body.classList.add('dashboard-body');

    // Fetch profile info
    fetch(`${API_URL}/auth/me`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.data) {
          const profile = data.data;
          setName(profile.name || '');
          setEmail(profile.email || '');
          setMobile(profile.mobile || '');
          setQualification(profile.qualification || '');
          setSubjects(profile.subjects ? profile.subjects.join(', ') : '');
          setLocation(profile.location || '');
          setRate(profile.rate || 0);
          setAvailability(profile.availability || 'Evenings');
          setSchedule(profile.schedule || '');
          setBio(profile.bio || '');
        }
      })
      .catch((err) => console.error(err));

    return () => {
      document.body.classList.remove('dashboard-body');
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUpdating(true);

    try {
      const res = await fetch(`${API_URL}/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          name,
          mobile,
          qualification,
          subjects,
          location,
          rate,
          availability,
          schedule,
          bio
        })
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        // Refresh local user storage info
        const cachedUser = JSON.parse(localStorage.getItem('user'));
        cachedUser.name = name;
        login(token, cachedUser);
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error updating profile.', 'error');
    } finally {
      setUpdating(false);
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
            <Link className="sidebar-link" to="/teacher">
              <i className="bi bi-speedometer2"></i> Dashboard
            </Link>
            <Link className="sidebar-link active" to="/teacher/profile">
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
              <h1 className="h2 fw-bold text-white">Manage Profile Details</h1>
              <p className="text-muted small">Update your tutoring subjects, rates, availability schedule, and biography bio</p>
            </div>
          </div>

          <div className="card glass-card border-0">
            <div className="card-body p-4">
              <form onSubmit={handleSubmit}>
                <h5 className="fw-bold text-white-50 border-bottom border-secondary pb-2 mb-3">Basic Information</h5>
                <div className="row g-3 mb-4">
                  <div className="col-md-6">
                    <label className="form-label text-white-50 small fw-semibold">Full Name</label>
                    <input
                      type="text"
                      className="form-control glass-input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-white-50 small fw-semibold">Email Address (Read-only)</label>
                    <input type="email" className="form-control glass-input" value={email} readonly />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label text-white-50 small fw-semibold">Mobile Number</label>
                    <input
                      type="text"
                      className="form-control glass-input"
                      value={mobile}
                      onChange={(e) => setMobile(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <h5 class="fw-bold text-white-50 border-bottom border-secondary pb-2 mb-3">Tutor Professional Profile</h5>
                <div class="row g-3 mb-4">
                  <div class="col-md-6">
                    <label class="form-label text-white-50 small fw-semibold">Qualifications</label>
                    <input
                      type="text"
                      class="form-control glass-input"
                      value={qualification}
                      onChange={(e) => setQualification(e.target.value)}
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label text-white-50 small fw-semibold">Teaching Location</label>
                    <input
                      type="text"
                      class="form-control glass-input"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label text-white-50 small fw-semibold">Subjects (Comma separated)</label>
                    <input
                      type="text"
                      class="form-control glass-input"
                      value={subjects}
                      onChange={(e) => setSubjects(e.target.value)}
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label text-white-50 small fw-semibold">Rate per hour ($)</label>
                    <input
                      type="number"
                      class="form-control glass-input"
                      value={rate}
                      onChange={(e) => setRate(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div class="col-md-6">
                    <label class="form-label text-white-50 small fw-semibold">Availability</label>
                    <select
                      class="form-select glass-input"
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                    >
                      <option value="Evenings">Evenings</option>
                      <option value="Weekends">Weekends</option>
                      <option value="Mornings">Mornings</option>
                      <option value="Flexible">Flexible</option>
                    </select>
                  </div>
                  <div class="col-md-6">
                    <label class="form-label text-white-50 small fw-semibold">Schedule Time Slots</label>
                    <input
                      type="text"
                      class="form-control glass-input"
                      value={schedule}
                      onChange={(e) => setSchedule(e.target.value)}
                      required
                    />
                  </div>
                  <div class="col-12">
                    <label class="form-label text-white-50 small fw-semibold">Brief Tutor Bio</label>
                    <textarea
                      class="form-control glass-input"
                      rows="4"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      required
                    ></textarea>
                  </div>
                </div>

                <button type="submit" className="btn btn-premium-primary py-2.5 px-4" disabled={updating}>
                  {updating ? 'Updating...' : 'Update Profile Details'}
                </button>
              </form>
            </div>
          </div>
        </main>

      </div>
    </div>
  );
};

export default TeacherProfile;
