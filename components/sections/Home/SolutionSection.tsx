// components/sections/SolutionSection.tsx
export default function SolutionSection() {
  return (
    <section id="solution" className="section">
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <h2>One Platform. Total School Intelligence.</h2>
            <p className="lead">
              SmartEduOps replaces 6–10 disconnected systems with one trusted platform that powers modern, accountable schools.
            </p>
            <ul className="list-unstyled mt-4">
              <li><i className="bi bi-check-circle-fill text-success me-2"></i> Attendance → Early-warning intelligence</li>
              <li><i className="bi bi-check-circle-fill text-success me-2"></i> Parent-facing transparency</li>
              <li><i className="bi bi-check-circle-fill text-success me-2"></i> IPSAS-ready finance & compliance</li>
              <li><i className="bi bi-check-circle-fill text-success me-2"></i> Multi-branch support</li>
              <li><i className="bi bi-check-circle-fill text-success me-2"></i> CBE simulation layer (via Jalsoft CAD)</li>
            </ul>
          </div>
          <div className="col-lg-6">
            <img 
              src="/images/modules-diagram.png" 
              alt="SmartEduOps Modules" 
              className="img-fluid rounded shadow" 
            />
          </div>
        </div>
      </div>
    </section>
  )
}