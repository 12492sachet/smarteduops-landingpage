// components/sections/ModulesSection.tsx
export default function ModulesSection() {
  const modules = [
    // Core Operations
    { icon: 'bi-people', ci: 90, title: 'Student & Staff Mgmt', desc: 'RBAC, profiles, multi-branch support' },
    { icon: 'bi-calendar-week', ci: 92, title: 'Timetable Management', desc: 'Class, teacher & optional parent schedules' },
    { icon: 'bi-building', ci: 98, title: 'Multi-Branch Support', desc: 'Unified control across campuses' },
    
    // Attendance & Intelligence
    { icon: 'bi-calendar-check', ci: 94, title: 'Attendance Intelligence', desc: 'Dropout risk, fraud detection, flags' },
    { icon: 'bi-person-check', ci: 95, title: 'Visitor Gate Pass', desc: 'Check-in/out, digital logs, security' },
    
    // Finance & Compliance
    { icon: 'bi-cash-stack', ci: 97, title: 'Fees & IPSAS Finance', desc: 'Invoicing, reconciliation, audit-ready reports' },
    { icon: 'bi-receipt', ci: 91, title: 'Expense Tracking', desc: 'Budgets, approvals, fund utilization' },
    { icon: 'bi-wallet2', ci: 93, title: 'Payroll Management', desc: 'Staff salaries, allowances, deductions' },
    {icon: 'bi-clipboard-check', ci: 92, title: 'Board of Management (BoM)', desc: 'Digital BoM workflows: meeting scheduling, expenditure approvals, member management, and attendance tracking'},
    // Academics & Learning
    { icon: 'bi-book', ci: 91, title: 'Academic Performance', desc: 'Grades, exams, trends, parent dashboards' },
    { icon: 'bi-mortarboard', ci: 90, title: 'CBE Simulations', desc: 'Virtual labs for schools without physical facilities' },
    
    // Communication & Engagement
    { icon: 'bi-chat-dots', ci: 96, title: 'SMS Engine', desc: 'Attendance, fee & performance alerts to parents' },
    { icon: 'bi-phone', ci: 94, title: 'Parent Portal', desc: 'Real-time visibility into attendance, fees & grades' },
    
    // Assets & Resources
    { icon: 'bi-house', ci: 90, title: 'Accommodation', desc: 'Hostel rooms, beds, billing linkage' },
    { icon: 'bi-bus-front', ci: 93, title: 'Transport Management', desc: 'Route tracking, student allocation, billing' },
    { icon: 'bi-bookshelf', ci: 96, title: 'Library Management', desc: 'Book inventory, borrowing, returns' },
    { icon: 'bi-box-seam', ci: 98, title: 'Asset Tracking', desc: 'Equipment, devices, maintenance logs' },
    
    // Customization & Data
    { icon: 'bi-file-earmark-text', ci: 90, title: 'Custom Forms', desc: 'Surveys, REEM, discipline, compliance data' },
    { icon: 'bi-graph-up', ci: 91, title: 'Predictive Analytics', desc: 'Revenue risk, intervention needs, fraud patterns' },
  ];

  return (
    <section id="modules" className="stats section bg-light">
      <div className="container" data-aos="fade-up">
        <div className="text-center mb-5">
          <h2>Core Modules</h2>
          <p className="lead">
            A full-stack operations platform — built for African schools, compliant, intelligent, and scalable.
          </p>
        </div>
        <div className="row g-4 mt-4">
          {modules.map((mod, i) => (
            <div className="col-xl-3 col-lg-6 col-md-6" key={i}>
              <div className="metric-card" data-aos="flip-left" data-aos-delay="400">
                <div className="metric-header">
                  <div className="metric-icon-wrapper">
                    <i className={`bi ${mod.icon}`}></i>
                  </div>
                  <div className="metric-value">
                    <span data-purecounter-start="0" data-purecounter-end={mod.ci} data-purecounter-duration="1" className="purecounter"></span>
                  </div>
                </div>
               <div className="metric-info">
                  <h4>{mod.title}</h4>
                  <p>{mod.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}