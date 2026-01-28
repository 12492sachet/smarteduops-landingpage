// components/sections/ModulesSection.tsx
export default function ModulesSection() {
  const modules = [
    { icon: 'bi-people', title: 'Student & Staff Mgmt', desc: 'RBAC, profiles, multi-branch' },
    { icon: 'bi-calendar-check', title: 'Attendance Intelligence', desc: 'Dropout risk, fraud detection' },
    { icon: 'bi-cash-stack', title: 'Fees & Finance', desc: 'IPSAS reports, remote payments' },
    { icon: 'bi-bus-front', title: 'Transport', desc: 'Route tracking, billing linkage' },
    { icon: 'bi-book', title: 'Academic Tracking', desc: 'Grades, exams, trends' },
    { icon: 'bi-chat-dots', title: 'SMS Engine', desc: 'Attendance, fee, performance alerts' },
    { icon: 'bi-house', title: 'Accommodation', desc: 'Hostel management, billing' },
    { icon: 'bi-graph-up', title: 'Predictive Analytics', desc: 'Revenue risk, intervention needs' },
  ]

  return (
    <section id="modules" className="featured-programs section bg-light">
      <div className="container" data-aos="fade-up">
        <div className="text-center mb-5">
          <h2>Core Modules</h2>
          <p>Everything a modern African school needs — built for real-world constraints.</p>
        </div>
        <div className="row g-4">
          {modules.map((mod, i) => (
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="program-item p-3 border rounded h-100">
                <div className="item-icon mb-2">
                  <i className={`bi ${mod.icon} fs-3 text-primary`}></i>
                </div>
                <h5>{mod.title}</h5>
                <p className="text-muted small">{mod.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}