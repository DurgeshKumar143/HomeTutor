import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const Contact = () => {
  const { showToast } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    showToast('Your message has been sent successfully! We will get back to you soon.');
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div>
      <section className="bg-gradient-custom text-white py-5 text-center">
        <div className="container">
          <h1 className="fw-bold">Contact Our Support Team</h1>
          <p class="lead">Have questions? We are here to assist you daily.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5">
            
            {/* Details Column */}
            <div className="col-md-5">
              <div className="card premium-card p-4 h-100 border-0">
                <div className="card-body">
                  <h4 className="fw-bold mb-4 text-gradient">Get In Touch</h4>
                  <p className="text-secondary mb-4">Please fill in the contact form or connect directly with our support help desk via the contact details provided below.</p>
                  
                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div className="fs-3 text-primary"><i class="bi bi-geo-alt-fill"></i></div>
                    <div>
                      <h6 className="fw-bold mb-0">Office Address</h6>
                      <small className="text-muted">123 Education Lane, Suite 400, NY</small>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3 mb-4">
                    <div className="fs-3 text-primary"><i class="bi bi-telephone-fill"></i></div>
                    <div>
                      <h6 class="fw-bold mb-0">Telephone Support</h6>
                      <small class="text-muted">+1 (234) 567-890</small>
                    </div>
                  </div>

                  <div className="d-flex align-items-center gap-3">
                    <div className="fs-3 text-primary"><i class="bi bi-envelope-fill"></i></div>
                    <div>
                      <h6 class="fw-bold mb-0">Email Support</h6>
                      <small class="text-muted">support@tutorconnect.com</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className="col-md-7">
              <div className="card premium-card p-4 border-0">
                <div className="card-body">
                  <h4 className="fw-bold mb-4 text-gradient">Send Us A Message</h4>
                  <form onSubmit={handleSubmit}>
                    <div className="row g-3 mb-3">
                      <div className="col-md-6">
                        <label className="form-label text-secondary small fw-semibold">Your Name</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="e.g. John Doe"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label text-secondary small fw-semibold">Your Email</label>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="e.g. john@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="mb-3">
                      <label className="form-label text-secondary small fw-semibold">Subject</label>
                      <input
                        type="text"
                        className="form-control"
                        placeholder="e.g. Billing, Account Help"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        required
                      />
                    </div>

                    <div className="mb-4">
                      <label className="form-label text-secondary small fw-semibold">Message Content</label>
                      <textarea
                        className="form-control"
                        rows="5"
                        placeholder="Type details here..."
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        required
                      ></textarea>
                    </div>

                    <button type="submit" className="btn btn-premium-primary w-100 py-2.5">Send Message</button>
                  </form>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
