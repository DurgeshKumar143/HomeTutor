import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Footer = () => {
  const location = useLocation();

  // Hide footer inside dashboard routes to keep views clean
  const isDashboard = location.pathname.startsWith('/admin') ||
    location.pathname.startsWith('/teacher') ||
    location.pathname.startsWith('/student');

  if (isDashboard) return null;

  return (
    <footer className="mt-auto">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-4">
            <h5 className="fw-bold text-white mb-3"><i className="bi bi-book-half text-primary"></i> HomeTutor</h5>
            <p className="small text-muted-light">We are dedicated to bridging the gap between top-quality verified local tutors and students seeking individual academic focus.</p>
            <div className="d-flex gap-3 fs-5 mt-3">
              <a href="#"><i className="bi bi-facebook text-primary"></i></a>
              <a href="#"><i className="bi bi-twitter-x text-white"></i></a>
              <a href="#"><i className="bi bi-instagram text-danger"></i></a>
              <a href="#"><i className="bi bi-linkedin text-info"></i></a>
            </div>
          </div>
          <div className="col-md-4 col-lg-2 ms-auto">
            <h6 className="fw-bold text-white mb-3">Links</h6>
            <ul className="list-unstyled">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/tutors">Find Tutors</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
            </ul>
          </div>
          <div className="col-md-4 col-lg-3">
            <h6 className="fw-bold text-white mb-3">Support & Policies</h6>
            <ul className="list-unstyled">
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Terms & Conditions</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Tutor Guidelines</a></li>
            </ul>
          </div>
          <div className="col-md-4 col-lg-3">
            <h6 className="fw-bold text-white mb-3">Contact Info</h6>
            <p className="small mb-1"><i className="bi bi-telephone text-primary me-2"></i> +1 (234) 567-890</p>
            <p className="small mb-1"><i className="bi bi-envelope text-primary me-2"></i> support@hometutor.com</p>
            <p className="small"><i className="bi bi-geo-alt text-primary me-2"></i> 123 Education Lane, NY</p>
          </div>
        </div>
        <div className="border-top border-secondary mt-4 pt-3 text-center small">
          <p className="mb-0">&copy; 2026 HomeTutor. All rights reserved. Designed for student educational projects.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
