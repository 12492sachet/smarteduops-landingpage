// components/sections/HeroSection.tsx
import Link from "next/link";

export default function HeroSection() {
  return (
    <section id="hero" className="hero section">
      <div className="hero-wrapper">
        <div className="container mb-4">
          <div className="row align-items-center">
            <div
              className="col-lg-6 hero-content"
              data-aos="fade-right"
              data-aos-delay="100"
            >
              <h1>The Operating System for African Schools</h1>
              <p>
                SmartEduOps unifies attendance, finance, academics, analytics,
                and parent engagement into one intelligent platform.
              </p>
              <div className="stats-row">
                <div className="stat-item">
                  <span className="stat-number">100,000+</span>
                  <span className="stat-label">Schools in Africa</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">Live</span>
                  <span className="stat-label">In Production</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">IPSAS</span>
                  <span className="stat-label">Compliant</span>
                </div>
              </div>
              <div className="action-buttons">
                <Link href="#demo" className="btn btn-primary">
                  Request Demo
                </Link>
                <Link
                  href="https://smarteduops.com"
                  target="_blank"
                  className="btn btn-outline-light"
                >
                  View Live System
                </Link>
              </div>
            </div>
            <div
              className="col-lg-6 hero-media"
              data-aos="zoom-in"
              data-aos-delay="200"
            >
              <img
                src="/assets/img/analytics1.png"
                alt="SmartEduOps Dashboard"
                className="img-fluid main-image"
              />
              <div className="image-overlay">
                <div className="badge-accredited">
                  <i className="bi bi-patch-check-fill"></i>
                  <span>Live in Kenya</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Cards */}
        <div
          className="feature-cards-wrapper mt-2"
          data-aos="fade-up"
          data-aos-delay="300"
        >
          <div className="container">
            <div className="row gy-4">
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="100">
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="bi bi-people-fill"></i>
                  </div>
                  <div className="feature-content">
                    <h3>Attendance Intelligence</h3>
                    <p>
                      AI-powered early warning for dropouts, truancy, and fraud.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="200">
                <div className="feature-card active">
                  <div className="feature-icon">
                    <i className="bi bi-cash-coin"></i>
                  </div>
                  <div className="feature-content">
                    <h3>IPSAS-Aligned Finance</h3>
                    <p>
                      Fee tracking, reconciliation, and audit-ready reporting.
                    </p>
                  </div>
                </div>
              </div>
              <div className="col-lg-4" data-aos="fade-up" data-aos-delay="300">
                <div className="feature-card">
                  <div className="feature-icon">
                    <i className="bi bi-phone"></i>
                  </div>
                  <div className="feature-content">
                    <h3>Parent SMS & Payments</h3>
                    <p>Real-time alerts and remote fee payments via mobile.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Event */}
        <div className="upcoming-event" data-aos="fade-up" data-aos-delay="400">
          <div className="container">
            <div className="event-content">
              <div className="event-date">
                <span className="day">NOW</span>
                <span className="month">LIVE</span>
              </div>
              <div className="event-info">
                <h3>SmartEduOps Is Already Running</h3>
                <p>
                  Actively used by a real school in Kenya. Multi-branch, RBAC,
                  and SMS-enabled.
                </p>
              </div>
              <div className="event-action">
                <a
                  href="https://smarteduops.com"
                  target="_blank"
                  className="btn-event"
                >
                  Visit Live Platform
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
