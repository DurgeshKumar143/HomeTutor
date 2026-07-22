import React from 'react';

const About = () => {
  return (
    <div>
      <section className="bg-gradient-custom text-white py-5 text-center">
        <div className="container">
          <h1 className="fw-bold">About Our Institute</h1>
          <p class="lead">Bridging qualified teachers and eager learners together.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <img src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=1470&auto=format&fit=crop" className="img-fluid rounded-4 shadow-lg" alt="About our platform" />
            </div>
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4">Empowering Students to Achieve Excellence</h2>
              <p className="text-secondary">Established in 2026, HomeTutor began with a simple idea: that every student deserves customized educational attention. Traditional classrooms can leave some students behind. Our platform resolves this by pairing certified local tutors with students, fostering a structured space for growth.</p>
              <p className="text-secondary">With our robust online portal, finding home tutors has never been easier. We vet every tutor for qualification, safety, and instructional background so parents can enjoy absolute peace of mind.</p>
              
              <div className="row mt-4 g-3">
                <div className="col-sm-6">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary fs-4"></i>
                    <span className="fw-semibold">100% Certified Tutors</span>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary fs-4"></i>
                    <span className="fw-semibold">Flexible Timings</span>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary fs-4"></i>
                    <span className="fw-semibold">Safety Verified Check</span>
                  </div>
                </div>
                <div className="col-sm-6">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-patch-check-fill text-primary fs-4"></i>
                    <span className="fw-semibold">Affordable Hourly Rates</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-light py-5">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card premium-card p-4 h-100 border-0">
                <div className="card-body">
                  <div className="text-primary mb-3 fs-1"><i className="bi bi-bullseye"></i></div>
                  <h4 className="fw-bold">Our Mission</h4>
                  <p className="text-muted">To democratize access to exceptional customized home tutoring. We strive to provide highly effective personal learning systems that improve grades, build student confidence, and cultivate a long-term passion for learning.</p>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card premium-card p-4 h-100 border-0">
                <div className="card-body">
                  <div className="text-secondary mb-3 fs-1"><i class="bi bi-eye"></i></div>
                  <h4 className="fw-bold">Our Vision</h4>
                  <p className="text-muted">To build the world's most trusted educational network connecting mentors and students. We envision a community where matching student learning profiles with tutoring specialties is instantaneous, safe, and highly successful.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
