import React from 'react';

const Services = () => {
  return (
    <div>
      <section className="bg-gradient-custom text-white py-5 text-center">
        <div className="container">
          <h1 className="fw-bold">Our Tutoring Services</h1>
          <p className="lead">Personalized guidance formats designed to match your specific study needs.</p>
        </div>
      </section>

      <section className="py-5">
        <div className="container">
          <div className="row g-5 align-items-center mb-5">
            <div className="col-lg-6">
              <h2 className="fw-bold text-gradient mb-3">1. Personalized Home Tuition</h2>
              <p className="text-secondary fs-5">Get verified local mentors to teach at the comfort of your house. Physical home tuition delivers optimal student engagement, minimizes online distractions, and lets tutors observe individual learning styles firsthand.</p>
              <ul className="list-unstyled mt-3 text-secondary">
                <li><i className="bi bi-check-circle-fill text-primary me-2"></i> Custom-designed lesson plans matching school curriculums.</li>
                <li><i class="bi bi-check-circle-fill text-primary me-2"></i> Real-time physical guidance, doubt solving, and test practice.</li>
                <li><i class="bi bi-check-circle-fill text-primary me-2"></i> Safe, thoroughly verified background checks for all local mentors.</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <img src="https://images.unsplash.com/photo-1577896851231-70ef18881754?q=80&w=1470&auto=format&fit=crop" className="img-fluid rounded-4 shadow-md" alt="Home tuition illustration" />
            </div>
          </div>

          <hr className="my-5" />

          <div className="row g-5 align-items-center flex-lg-row-reverse">
            <div className="col-lg-6">
              <h2 className="fw-bold text-gradient mb-3">2. Flexible Online Tuition</h2>
              <p className="text-secondary fs-5">Learn from home, eliminating travel times entirely. Students can connect with verified subject experts across regions using standard digital whiteboards, screen-sharing, and interactive chat tools.</p>
              <ul className="list-unstyled mt-3 text-secondary">
                <li><i className="bi bi-check-circle-fill text-primary me-2"></i> Recorded learning sessions for convenient exam reviews.</li>
                <li><i class="bi bi-check-circle-fill text-primary me-2"></i> Seamless scheduling through our interactive digital dashboard.</li>
                <li><i class="bi bi-check-circle-fill text-primary me-2"></i> Broader access to top-tier tutors regardless of geographical proximity.</li>
              </ul>
            </div>
            <div className="col-lg-6">
              <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1470&auto=format&fit=crop" className="img-fluid rounded-4 shadow-md" alt="Online tuition illustration" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
