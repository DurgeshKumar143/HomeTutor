import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, API_URL } from '../context/AuthContext';

const Login = () => {
  const { login, showToast } = useAuth();
  const navigate = useNavigate();

  const [role, setRole] = useState('student');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password, role })
      });
      const result = await res.json();

      if (result.success) {
        showToast('Login successful! Redirecting...');
        login(result.token, result.user);
        
        setTimeout(() => {
          if (result.user.role === 'admin') navigate('/admin');
          else if (result.user.role === 'teacher') navigate('/teacher');
          else if (result.user.role === 'student') navigate('/student');
        }, 1000);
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
    <section className="container py-5 my-auto d-flex align-items-center justify-content-center" style={{ minHeight: 'calc(100vh - 120px)' }}>
      <div className="card glass-card p-0 shadow-2xl border-0 overflow-hidden rounded-4" style={{ maxWidth: '960px', width: '100%' }}>
        <div className="row g-0">
          
          {/* Left Column: Visual branding banner */}
          <div className="col-lg-5 bg-gradient-custom d-none d-lg-flex flex-column justify-content-between p-5 text-white position-relative">
            <div className="position-absolute top-0 start-0 w-100 h-100" style={{ background: 'radial-gradient(circle at 20% 30%, rgba(255,255,255,0.1) 0%, transparent 70%)' }}></div>
            
            <div className="position-relative z-2">
              <Link className="d-flex align-items-center gap-3 text-white text-decoration-none mb-5" to="/">
                <img src="/logo.png" alt="HomeTutor Logo" style={{ height: '55px', borderRadius: '12px', boxShadow: '0 8px 20px rgba(0,0,0,0.2)' }} />
                <h4 className="fw-bold mb-0">HomeTutor</h4>
              </Link>
              
              <h2 className="display-6 fw-bold mb-3 mt-4">Personalized Education at Your Fingertips.</h2>
              <p className="text-white-50 fs-6">Find certified local tutors specialized in academic preparation, STEM, sciences, and languages.</p>
            </div>
            
            <div className="position-relative z-2 mt-5">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-white bg-opacity-20 rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                  <i className="bi bi-patch-check-fill text-white fs-5"></i>
                </div>
                <span className="small fw-medium">100% Safety Verified & Certified Tutors</span>
              </div>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-white bg-opacity-20 rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                  <i className="bi bi-calendar-event-fill text-white fs-5"></i>
                </div>
                <span className="small fw-medium">Flexible Scheduling Slots</span>
              </div>
              <div className="d-flex align-items-center gap-3">
                <div className="bg-white bg-opacity-20 rounded-circle p-2 d-flex align-items-center justify-content-center" style={{ width: '40px', height: '40px' }}>
                  <i className="bi bi-currency-dollar text-white fs-5"></i>
                </div>
                <span className="small fw-medium">Affordable Hourly Student Rates</span>
              </div>
            </div>
          </div>

          {/* Right Column: Form Block */}
          <div className="col-lg-7 p-4 p-md-5 d-flex flex-column justify-content-center" style={{ backgroundColor: 'rgba(30, 41, 59, 0.4)' }}>
            <div>
              <h3 className="fw-bold mb-1 text-gradient">Welcome Back</h3>
              <p className="text-muted small mb-4">Choose your system role to log in securely.</p>
              
              <form onSubmit={handleSubmit}>
                {/* Role Switch */}
                <div className="mb-4">
                  <label className="form-label fw-semibold text-white-50 small mb-2 d-block">System Access Role</label>
                  <div className="btn-group w-100" role="group">
                    <input
                      type="radio"
                      className="btn-check"
                      name="login-role"
                      id="role-student"
                      value="student"
                      checked={role === 'student'}
                      onChange={() => setRole('student')}
                    />
                    <label className="btn btn-outline-primary py-2.5 fw-semibold" htmlFor="role-student">
                      <i className="bi bi-mortarboard-fill"></i> Student
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="login-role"
                      id="role-teacher"
                      value="teacher"
                      checked={role === 'teacher'}
                      onChange={() => setRole('teacher')}
                    />
                    <label className="btn btn-outline-primary py-2.5 fw-semibold" htmlFor="role-teacher">
                      <i className="bi bi-person-workspace"></i> Teacher
                    </label>

                    <input
                      type="radio"
                      className="btn-check"
                      name="login-role"
                      id="role-admin"
                      value="admin"
                      checked={role === 'admin'}
                      onChange={() => setRole('admin')}
                    />
                    <label className="btn btn-outline-primary py-2.5 fw-semibold" htmlFor="role-admin">
                      <i className="bi bi-shield-lock-fill"></i> Admin
                    </label>
                  </div>
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label text-white-50 small fw-semibold">Email Address</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-secondary text-white-50"><i className="bi bi-envelope"></i></span>
                    <input
                      type="email"
                      className="form-control glass-input"
                      placeholder="e.g. student@test.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                {/* Password with Toggle */}
                <div className="mb-4">
                  <label className="form-label text-white-50 small fw-semibold">Password</label>
                  <div className="input-group">
                    <span className="input-group-text bg-transparent border-secondary text-white-50"><i className="bi bi-lock"></i></span>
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

                <button type="submit" className="btn btn-premium-primary w-100 py-3 mt-2" disabled={loading}>
                  {loading ? (
                    <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  ) : null}
                  Access Dashboard Account
                </button>
              </form>

              <p className="text-center mt-4 mb-0 small text-white-50">
                Don't have an account? <Link to="/register" className="text-primary fw-semibold text-decoration-none">Register here</Link>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Login;
