import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API_URL } from '../context/AuthContext';

const Home = () => {
  const [subject, setSubject] = useState('');
  const [location, setLocation] = useState('');
  const [featuredTutors, setFeaturedTutors] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loadingTutors, setLoadingTutors] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Fetch featured tutors (limit to 3 approved tutors)
    fetch(`${API_URL}/tutors`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFeaturedTutors(data.data.slice(0, 3));
        }
        setLoadingTutors(false);
      })
      .catch((err) => {
        console.error('Error fetching tutors:', err);
        setLoadingTutors(false);
      });

    // Fetch testimonials
    fetch(`${API_URL}/feedbacks/public`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setTestimonials(data.data);
        }
      })
      .catch((err) => console.error('Error fetching testimonials:', err));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/tutors?subject=${encodeURIComponent(subject)}&location=${encodeURIComponent(location)}`);
  };

  return (
    <div>
      {/* Hero Carousel */}
      <div id="heroCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-inner">
          <div className="carousel-item active carousel-item-custom" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524178232363-1fb2b075b655?q=80&w=1470&auto=format&fit=crop')" }}>
            <div className="carousel-overlay"></div>
            <div className="carousel-caption text-start d-flex align-items-center h-100">
              <div className="container">
                <div className="row">
                  <div className="col-lg-8">
                    <span className="badge bg-primary px-3 py-2 mb-3">Empowering Education</span>
                    <h1 className="display-4 fw-bold text-white mb-3">Connect With Verified Home Tutors</h1>
                    <p className="fs-5 text-light-muted mb-4">Unlock your child's academic potential with personalized, one-on-one attention from certified subject experts in your neighborhood.</p>
                    <Link to="/tutors" className="btn btn-premium-primary me-3 text-white decoration-none">Browse All Tutors</Link>
                    <a href="#search-section" className="btn btn-premium-secondary text-white border-white">Search Subject</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar Section */}
      <section id="search-section" className="container py-5 mt-minus-5 position-relative z-3">
        <div className="card p-4 shadow border-0 rounded-4" style={{ background: "rgba(255, 255, 255, 0.95)", backdropFilter: "blur(10px)" }}>
          <h4 className="fw-bold mb-3 text-gradient">Search for a Home Tutor</h4>
          <form onSubmit={handleSearch} className="row g-3">
            <div className="col-md-5">
              <label className="form-label fw-semibold text-secondary">What subject do you want to learn?</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-search"></i></span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Mathematics, Physics, Chemistry"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-5">
              <label className="form-label fw-semibold text-secondary">Where is your location?</label>
              <div className="input-group">
                <span className="input-group-text"><i className="bi bi-geo-alt"></i></span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="e.g., Downtown, California, Seattle"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-2 d-flex align-items-end">
              <button type="submit" className="btn btn-premium-primary w-100 py-2.5">Find Tutors</button>
            </div>
          </form>
        </div>
      </section>

      {/* Subject Categories */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Popular Subject Categories</h2>
            <p className="text-muted">Find specialized expert tutors for any subject, any standard.</p>
          </div>
          <div className="row g-4">
            <div className="col-6 col-md-3">
              <Link to="/tutors?subject=Mathematics" className="subject-card">
                <div className="subject-icon"><i className="bi bi-plus-slash-minus"></i></div>
                <h5 className="fw-bold">Mathematics</h5>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/tutors?subject=Science" className="subject-card">
                <div className="subject-icon"><i className="bi bi-calculator"></i></div>
                <h5 className="fw-bold">Sciences</h5>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/tutors?subject=English" className="subject-card">
                <div className="subject-icon"><i className="bi bi-translate"></i></div>
                <h5 className="fw-bold">Languages</h5>
              </Link>
            </div>
            <div className="col-6 col-md-3">
              <Link to="/tutors?subject=Computer" className="subject-card">
                <div className="subject-icon"><i className="bi bi-laptop"></i></div>
                <h5 className="fw-bold">Coding & CS</h5>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Tutors */}
      <section className="py-5">
        <div className="container">
          <div className="text-center mb-5">
            <h2 className="fw-bold">Meet Our Featured Tutors</h2>
            <p className="text-muted">Our top-rated and verified tutoring experts based on reviews.</p>
          </div>
          {loadingTutors ? (
            <div className="spinner-container">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : (
            <div className="row">
              {featuredTutors.length > 0 ? (
                featuredTutors.map((tutor) => (
                  <div key={tutor._id} className="col-md-4 mb-4">
                    <div className="card premium-card h-100">
                      <div className="card-body p-4 text-center">
                        <div className="subject-icon mb-3 bg-gradient-custom text-white">
                          {tutor.name.charAt(0).toUpperCase()}
                        </div>
                        <h5 className="card-title fw-bold">{tutor.name}</h5>
                        <p className="text-muted small mb-2"><i className="bi bi-geo-alt-fill text-primary"></i> {tutor.location}</p>
                        <div className="badge bg-light text-dark border mb-3">{tutor.qualification}</div>
                        <p className="card-text mb-4 text-secondary small text-truncate" style={{ maxWidth: '100%' }}>{tutor.bio || 'Professional and highly experienced home tutor.'}</p>
                        <div className="d-flex justify-content-between align-items-center mt-3 pt-3 border-top">
                          <span className="fw-bold text-primary">${tutor.rate}/hr</span>
                          <span className="text-warning fw-semibold">⭐ {tutor.rating.toFixed(1)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="col-12 text-center text-muted">
                  <p>No tutors available at the moment.</p>
                </div>
              )}
            </div>
          )}
          <div className="text-center mt-4">
            <Link to="/tutors" className="btn btn-premium-secondary">View All Tutors</Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-5 bg-gradient-custom text-white position-relative overflow-hidden">
        <div className="container py-4">
          <div className="text-center mb-5">
            <h2 className="fw-bold text-white">What Our Students Say</h2>
            <p className="text-white-50">Real reviews from students who improved their grades using our system.</p>
          </div>
          <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel">
            <div className="carousel-inner">
              {testimonials.length > 0 ? (
                testimonials.map((fb, idx) => (
                  <div key={fb._id} className={`carousel-item ${idx === 0 ? 'active' : ''}`}>
                    <div className="text-center px-5">
                      <p className="fs-5 italic">"{fb.message}"</p>
                      <h5 className="fw-bold mt-4 mb-1">{fb.studentName}</h5>
                      <div className="text-warning">
                        {'★'.repeat(fb.rating)}{'☆'.repeat(5 - fb.rating)}
                      </div>
                      {fb.tutorName && <small className="text-white-50">Reviewed Tutor: {fb.tutorName}</small>}
                    </div>
                  </div>
                ))
              ) : (
                <div className="carousel-item active">
                  <div className="text-center px-5">
                    <p className="fs-5 italic">"This platform connects students with extremely knowledgeable tutors. Highly recommended!"</p>
                    <h5 className="fw-bold mt-4 mb-1">Rohan Sharma</h5>
                    <div className="text-warning">★★★★★</div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
