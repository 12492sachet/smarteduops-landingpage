// components/sections/ProblemSection.tsx
export default function ProblemSection() {
  return (
    <section id="problem" className="about section bg-light">
      <div className="container" data-aos="fade-up">
        <div className="text-center mb-5">
          <h2>The Problem with School Operations Today</h2>
          <p className="text-muted">
            Fragmented tools, paper registers, and manual reports cause lost revenue, weak accountability, and undetected dropouts.
          </p>
        </div>
        <div className="row g-4">
          {[
            { icon: 'bi-file-text', title: 'Manual Attendance', desc: 'Paper registers, fake entries, no analytics.' },
            { icon: 'bi-exclamation-triangle', title: 'Invisible Dropouts', desc: 'No system flags declining attendance.' },
            { icon: 'bi-currency-dollar', title: 'Fee Leakage', desc: 'Weak reconciliation, hard to audit collections.' },
            { icon: 'bi-people', title: 'Disconnected Parents', desc: 'No real-time visibility into performance or fees.' }
          ].map((item, i) => (
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="value-card text-center p-4">
                <div className="value-icon mb-3">
                  <i className={`bi ${item.icon} fs-1 text-danger`}></i>
                </div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}