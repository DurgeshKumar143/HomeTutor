import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate, Link } from 'react-router-dom';
import { useAuth, API_URL } from '../context/AuthContext';

const Tutors = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, token, showToast } = useAuth();
  
  const [subject, setSubject] = useState(searchParams.get('subject') || '');
  const [location, setLocation] = useState(searchParams.get('location') || '');
  const [query, setQuery] = useState('');
  const [tutors, setTutors] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchTutors = (s, l, q) => {
    setLoading(true);
    let url = `${API_URL}/tutors?subject=${encodeURIComponent(s)}&location=${encodeURIComponent(l)}&query=${encodeURIComponent(q)}`;
    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTutors(data.data);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        showToast('Failed to fetch tutors.', 'error');
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchTutors(subject, location, query);
  }, []);

  const handleApplyFilters = () => {
    fetchTutors(subject, location, query);
  };

  const handleRequestTuition = (tutorId, tutorName) => {
    if (!token) {
      showToast('Please log in to request a tutor.', 'warning');
      navigate('/login');
      return;
    }
    // Store request target in localStorage
    localStorage.setItem('pendingTutorId', tutorId);
    localStorage.setItem('pendingTutorName', tutorName);
    navigate('/student/request');
  };

  return (
    <div>
      <section className="bg-gradient-custom text-white py-5 text-center">
        <div className="container">
          <h1 className="fw-bold">Find a Home Tutor</h1>
          <p className="lead">Search and book verified, local subject experts directly.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-4">
            
            {/* Filters Sidebar */}
            <div className="col-lg-3">
              <div className="card premium-card p-4 border-0">
                <h5 className="fw-bold mb-3">Refine Search</h5>
                
                <div className="mb-3">
                  <label className="form-label text-secondary small fw-semibold">Subject</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Mathematics"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                  />
                </div>
                
                <div className="mb-3">
                  <label className="form-label text-secondary small fw-semibold">Location</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. Seattle"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                  />
                </div>

                <div className="mb-4">
                  <label className="form-label text-secondary small fw-semibold">Keyword / Name</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="e.g. John Doe"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>

                <button onClick={handleApplyFilters} className="btn btn-premium-primary w-100">Apply Filters</button>
              </div>
            </div>

            {/* Tutors Grid */}
            <div className="col-lg-9">
              {loading ? (
                <div className="spinner-container">
                  <div className="spinner-border text-primary" role="status"></div>
                </div>
              ) : (
                <div className="row g-4">
                  {tutors.length > 0 ? (
                    tutors.map((tutor) => (
                      <div key={tutor._id} className="col-md-6 col-lg-4 mb-4">
                        <div className="card premium-card h-100">
                          <div className="card-body p-4 d-flex flex-column">
                            <div className="d-flex align-items-center gap-3 mb-3">
                              <div className="subject-icon m-0 bg-gradient-custom text-white" style={{ width: '55px', height: '55px', lineHeight: '55px', fontSize: '1.4rem' }}>
                                {tutor.name.charAt(0).toUpperCase()}
                              </div>
                              <div>
                                <h5 className="fw-bold mb-0">{tutor.name}</h5>
                                <small className="text-muted"><i className="bi bi-geo-alt-fill text-primary"></i> {tutor.location}</small>
                              </div>
                            </div>
                            
                            <div className="mb-3">
                              <div className="badge bg-light text-dark border mb-1">{tutor.qualification}</div>
                              <div><small className="fw-semibold text-secondary">Subjects:</small> <span className="small">{tutor.subjects.join(', ')}</span></div>
                              <div><small className="fw-semibold text-secondary">Availability:</small> <span className="small">{tutor.availability || 'Flexible'}</span></div>
                              <div><small className="fw-semibold text-secondary">Schedule:</small> <span className="small">{tutor.schedule || 'Flexible'}</span></div>
                            </div>
                            
                            <p className="text-muted small flex-grow-1 mb-4">{tutor.bio || 'No bio provided.'}</p>
                            
                            <div className="d-flex justify-content-between align-items-center pt-3 border-top mt-auto">
                              <div>
                                <span className="fs-4 fw-bold text-primary">${tutor.rate}</span>
                                <span className="text-muted small">/hour</span>
                              </div>
                              <div className="text-warning fw-semibold mb-2">⭐ {tutor.rating.toFixed(1)}</div>
                            </div>

                            {user && user.role === 'student' ? (
                              <button onClick={() => handleRequestTuition(tutor._id, tutor.name)} className="btn btn-premium-primary w-100 mt-3">Request Tuition</button>
                            ) : !user ? (
                              <Link to="/login" className="btn btn-premium-secondary w-100 mt-3 text-center decoration-none">Login to Request</Link>
                            ) : null}
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="col-12 text-center text-muted py-5">
                      <p className="fs-5">No matching tutors found.</p>
                    </div>
                  )}
                </div>
              )}
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Tutors;
