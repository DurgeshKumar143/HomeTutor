import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, API_URL } from '../context/AuthContext';

const Register = () => {
  const { showToast } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Student specific
  const [studentClass, setStudentClass] = useState('');
  const [address, setAddress] = useState('');

  // Teacher specific
  const [qualification, setQualification] = useState('');
  const [location, setLocation] = useState('');
  const [subjects, setSubjects] = useState('');
  const [rate, setRate] = useState(0);
  const [availability, setAvailability] = useState('Evenings');
  const [schedule, setSchedule] = useState('');
  const [bio, setBio] = useState('');

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = { role, name, email, mobile, password };
    if (role === 'student') {
      payload.class = studentClass;
      payload.address = address;
    } else {
      payload.qualification = qualification;
      payload.location = location;
      payload.subjects = subjects;
      payload.rate = rate;
      payload.availability = availability;
      payload.schedule = schedule;
      payload.bio = bio;
    }

    try {
      const res = await fetch(`${API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const result = await res.json();

      if (result.success) {
        showToast(result.message);
        setTimeout(() => {
          navigate('/login');
        }, 1500);
      } else {
        showToast(result.message, 'error');
      }
    } catch (error) {
      console.error(error);
      showToast('Error connecting to backend API.', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="container py-5">
      <div className="row justify-content-center">
        <div className="col-lg-10">
          <div className="card glass-card p-0 shadow-2xl border-0 overflow-hidden rounded-4">
            <div className="row g-0">
              
              {/* Left Column: Visual branding banner */}
              <div className="col-lg-4 bg-gradient-custom d-none d-lg-flex flex-column justify-content-between p-5 text-white position-relative">
                <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 0%, transparent 70%)' }}></div>
                
                <div className="position-relative z-2">
                  <Link className="d-flex align-items-center gap-3 text-white text-decoration-none mb-5" to="/">
                    <img src="/logo.png" alt="HomeTutor Logo" style={{ height: '55px', borderRadius: '12px', boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }} />
                    <h4 className="fw-bold mb-0">HomeTutor</h4>
                  </Link>
                  
                  <h2 className="display-6 fw-bold mb-3 mt-4">Join Our Community Today.</h2>
                  <p className="text-white-50 fs-6">Whether you are a student searching for academic focus or a verified home tutor offering instruction, create your profile in minutes.</p>
                </div>
                
                <div className="position-relative z-2 mt-5">
                  <div className="d-flex align-items-center gap-2 mb-2 text-white-50">
                    <i className="bi bi-circle-fill" style={{ fontSize: '6px' }}></i>
                    <small>Step 1: Create profile</small>
                  </div>
                  <div className="d-flex align-items-center gap-2 mb-2 text-white-50">
                    <i className="bi bi-circle-fill" style={{ fontSize: '6px' }}></i>
                    <small>Step 2: Admin checks vetting</small>
                  </div>
                  <div className="d-flex align-items-center gap-2 text-white-50">
                    <i className="bi bi-circle-fill" style={{ fontSize: '6px' }}></i>
                    <small>Step 3: Connect and learn</small>
                  </div>
                </div>
              </div>

              {/* Right Column: Form Block */}
              <div className="col-lg-8 p-4 p-md-5" style={{ backgroundColor: 'rgba(30, 41, 59, 0.4)' }}>
                <h3 className="fw-bold mb-1 text-gradient">Create Account</h3>
                <p className="text-muted small mb-4">Register as a Student or join as a home Teacher.</p>

                <form onSubmit={handleSubmit}>
                  {/* Role Selector */}
                  <div className="mb-4 text-center text-lg-start">
                    <label className="form-label fw-semibold text-white-50 small mb-2 d-block">Select Registration Role</label>
                    <div className="btn-group" role="group" style={{ maxWidth: '320px', width: '100%' }}>
                      <input
                        type="radio"
                        className="btn-check"
                        name="reg-role"
                        id="reg-student"
                        value="student"
                        checked={role === 'student'}
                        onChange={() => setRole('student')}
                      />
                      <label className="btn btn-outline-primary py-2 fw-semibold" htmlFor="reg-student">
                        <i className="bi bi-mortarboard-fill"></i> Student
                      </label>

                      <input
                        type="radio"
                        className="btn-check"
                        name="reg-role"
                        id="reg-teacher"
                        value="teacher"
                        checked={role === 'teacher'}
                        onChange={() => setRole('teacher')}
                      />
                      <label className="btn btn-outline-primary py-2 fw-semibold" htmlFor="reg-teacher">
                        <i className="bi bi-person-workspace"></i> Teacher
                      </label>
                    </div>
                  </div>

                  {/* Common Fields */}
                  <h5 className="fw-bold text-white-50 border-bottom border-secondary pb-2 mb-3">Basic Information</h5>
                  <div className="row g-3 mb-4">
                    <div className="col-md-6">
                      <label className="form-label text-white-50 small fw-semibold">Full Name</label>
                      <input
                        type="text"
                        className="form-control glass-input"
                        placeholder="e.g. Jane Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white-50 small fw-semibold">Email Address</label>
                      <input
                        type="email"
                        className="form-control glass-input"
                        placeholder="e.g. jane@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white-50 small fw-semibold">Mobile Number</label>
                      <input
                        type="tel"
                        className="form-control glass-input"
                        placeholder="e.g. 5551234567"
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label text-white-50 small fw-semibold">Password</label>
                      <div className="input-group">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          className="form-control glass-input"
                          placeholder="••••••••"
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          required
                        />
                        <button
                          type="button"
                          className="btn btn-outline-secondary border-secondary bg-transparent text-white-50"
                          onClick={() => setShowPassword(!showPassword)}
                        >
                          <i className={`bi bi-eye${showPassword ? '-slash' : ''}`}></i>
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Student specific fields */}
                  {role === 'student' && (
                    <div>
                      <h5 className="fw-bold text-white-50 border-bottom border-secondary pb-2 mb-3">Student Academic Details</h5>
                      <div className="row g-3 mb-4">
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Class / Grade</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            placeholder="e.g. 10th Grade"
                            value={studentClass}
                            onChange={(e) => setStudentClass(e.target.value)}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Home Address</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            placeholder="e.g. 456 Elm St, New York"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Teacher specific fields */}
                  {role === 'teacher' && (
                    <div>
                      <h5 className="fw-bold text-white-50 border-bottom border-secondary pb-2 mb-3">Tutor Professional Profile</h5>
                      <div className="row g-3 mb-4">
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Qualifications</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            placeholder="e.g. B.Sc. Mathematics"
                            value={qualification}
                            onChange={(e) => setQualification(e.target.value)}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Teaching Location</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            placeholder="e.g. Seattle, California"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Subjects (Comma separated)</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            placeholder="e.g. Algebra, Calculus"
                            value={subjects}
                            onChange={(e) => setSubjects(e.target.value)}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Rate per hour ($)</label>
                          <input
                            type="number"
                            className="form-control glass-input"
                            placeholder="e.g. 35"
                            value={rate}
                            onChange={(e) => setRate(Number(e.target.value))}
                          />
                        </div>
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Availability</label>
                          <select
                            className="form-select glass-input"
                            value={availability}
                            onChange={(e) => setAvailability(e.target.value)}
                          >
                            <option value="Evenings">Evenings</option>
                            <option value="Weekends">Weekends</option>
                            <option value="Mornings">Mornings</option>
                            <option value="Flexible">Flexible</option>
                          </select>
                        </div>
                        <div className="col-md-6">
                          <label className="form-label text-white-50 small fw-semibold">Schedule Time Slots</label>
                          <input
                            type="text"
                            className="form-control glass-input"
                            placeholder="e.g. Mon-Fri 5 PM - 8 PM"
                            value={schedule}
                            onChange={(e) => setSchedule(e.target.value)}
                          />
                        </div>
                        <div className="col-12">
                          <label className="form-label text-white-50 small fw-semibold">Brief Tutor Bio</label>
                          <textarea
                            className="form-control glass-input"
                            rows="3"
                            placeholder="Tell students about your teaching experience..."
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                          ></textarea>
                        </div>
                      </div>
                    </div>
                  )}

                  <button type="submit" className="btn btn-premium-primary w-100 py-3 mt-3" disabled={loading}>
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                    ) : null}
                    Create Dashboard Account
                  </button>
                </form>

                <p className="text-center mt-4 mb-0 small text-white-50">
                  Already have an account? <Link to="/login" className="text-primary fw-semibold text-decoration-none">Login here</Link>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
