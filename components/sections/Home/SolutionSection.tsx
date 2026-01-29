// components/sections/SolutionSection.tsx
export default function SolutionSection() {
  return (
    <section id="solution" className="stats section">
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <div className="highlights-content">
              <h3 className="highlights-title">One Platform. Total School Intelligence.</h3>
               <p className="highlights-text">
                SmartEduOps replaces 6–10 disconnected systems with one trusted platform that powers modern, accountable schools.
               </p>
              <div className="highlights-features">
                <div className="feature-item" data-aos="fade-right" data-aos-delay="800">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Attendance → Early-warning intelligence</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="850">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Parent-facing transparency & SMS alerts</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="900">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>IPSAS-ready finance & compliance</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="950">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Multi-branch school support</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1000">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>CBE simulation layer (via Jalsoft CAD)</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1050">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Transport & accommodation management</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1100">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Library, visitors & blackbook tracking</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1150">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Custom forms for REEM, surveys & compliance</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1200">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Predictive analytics: fraud & dropout detection</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1250">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Strong RBAC & audit-ready logs</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1300">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Remote fee payments & parent portal</span>
                </div>
                <div className="feature-item" data-aos="fade-right" data-aos-delay="1350">
                  <i className="bi bi-check-circle-fill"></i>
                  <span>Timetable management (students, teachers, parents)</span>
                </div>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <img 
              src="/assets/img/attendance.png" 
              alt="SmartEduOps Modules" 
              className="img-fluid rounded shadow" 
            />
          </div>
        </div>
      </div>
    </section>
  )
}