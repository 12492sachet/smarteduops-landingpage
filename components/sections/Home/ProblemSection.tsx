// components/sections/ProblemSection.tsx
export default function ProblemSection() {
  return (
    <section id="problem" className="about section">
      <div className="container" data-aos="fade-up">
        <div className="row mt-5">
          <div className="col-lg-12">
            <div className="core-values" data-aos="fade-up" data-aos-delay="500">
              <div className="text-center mb-5">
                <h2>The Problem with School Operations Today</h2>
                <p className="text-muted">
                  Fragmented tools, paper registers, and manual reports cause lost revenue, weak accountability, and undetected dropouts.
                </p>
              </div>
              <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                {[
                    { 
                      icon: 'bi-file-text', 
                      title: 'Fake Attendance & Ghost Students', 
                      desc: 'Paper registers enable fraud — no way to verify who’s actually present or detect ghost students.' 
                    },
                    { 
                      icon: 'bi-exclamation-triangle', 
                      title: 'Silent Dropouts', 
                      desc: 'Students disengage quietly — schools only notice months later when it’s too late to intervene.' 
                    },
                    { 
                      icon: 'bi-currency-dollar', 
                      title: 'Fee Leakage & Unreconciled Payments', 
                      desc: 'Manual tracking causes lost revenue, reconciliation gaps, and audit failures.' 
                    },
                    { 
                      icon: 'bi-people', 
                      title: 'Blind Parents, Broken Trust', 
                      desc: 'Parents see nothing until there’s a crisis — no real-time access to attendance, grades, or fee status.' 
                    },
                    { 
                      icon: 'bi-building', 
                      title: 'Multi-Branch Chaos', 
                      desc: 'Schools with multiple campuses struggle with inconsistent records, duplicated efforts, and poor oversight.' 
                    },
                    { 
                      icon: 'bi-envelope', 
                      title: 'Disconnected Communication', 
                      desc: 'Important updates get lost in WhatsApp groups or paper notices — no reliable SMS or digital alerts.' 
                    },
                    { 
                      icon: 'bi-file-earmark-spreadsheet', 
                      title: 'Excel-Based Finance', 
                      desc: 'Fee tracking in spreadsheets leads to errors, version chaos, and zero IPSAS compliance.' 
                    },
                    { 
                      icon: 'bi-calendar-week', 
                      title: 'Manual Timetables', 
                      desc: 'Scheduling conflicts, last-minute changes, and no parent visibility into class schedules.' 
                    },
                    { 
                      icon: 'bi-bus-front', 
                      title: 'Untracked Transport', 
                      desc: 'No system to assign students to vehicles, track routes, or link transport fees to billing.' 
                    },
                    { 
                      icon: 'bi-house', 
                      title: 'Hostel Management Gaps', 
                      desc: 'Boarding schools lack tools to manage room assignments, bed allocation, and accommodation billing.' 
                    },
                    { 
                      icon: 'bi-bookshelf', 
                      title: 'Library on Paper', 
                      desc: 'Book borrowing tracked in notebooks — no digital inventory, overdue alerts, or usage analytics.' 
                    },
                    { 
                      icon: 'bi-person-check', 
                      title: 'Visitor Security Risks', 
                      desc: 'No digital check-in/out for visitors — schools can’t track who enters or ensure child safety.' 
                    },
                    { 
                      icon: 'bi-journal-text', 
                      title: 'Custom Data Collection Pain', 
                      desc: 'REEM forms, discipline logs, and surveys done manually — impossible to analyze or report on.' 
                    },
                    { 
                      icon: 'bi-mortarboard', 
                      title: 'CBE Practical Gaps', 
                      desc: 'Schools without labs can’t deliver Competency-Based Education practicals — limiting student progression.' 
                    },
                    { 
                      icon: 'bi-shield-lock', 
                      title: 'Weak RBAC & Audit Trails', 
                      desc: 'No role-based access control — staff see data they shouldn’t, and actions aren’t logged for compliance.' 
                    },
                    { 
                      icon: 'bi-graph-up', 
                      title: 'Zero Predictive Intelligence', 
                      desc: 'Schools react to problems instead of preventing them — no early warning for dropouts, fraud, or revenue risk.' 
                    }
                  ].map((item, i) => (
                  <div className="col" key={i}>
                    <div className="value-card">
                      <div className="value-icon">
                        <i className={`bi ${item.icon}`}></i>
                      </div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
           </div>
          </div>
      </div>
    </section>
  )
}