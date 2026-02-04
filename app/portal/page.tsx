import Link from 'next/link'

export default function PortalIndexPage() {
  const portals = [
    { href: '/portal/login?role=parents', label: 'Parent Portal', description: 'View your children\'s academics, attendance, fees, and messages.' },
    { href: '/portal/login?role=teachers', label: 'Teacher Portal', description: 'Manage classes, attendance, homework, grades, and assessments.' },
    { href: '/portal/login?role=students', label: 'Student Portal', description: 'Your timetable, homework, exams, fees, and campus life.' },
    { href: '/portal/school/dashboard', label: 'School Admin', description: 'Manage your school\'s academics, finance, and settings.' },
  ]

  return (
    <div className="container py-5">
      <h1 className="mb-4" style={{ color: 'var(--heading-color)' }}>Portals</h1>
      <p className="text-muted mb-4">Choose your portal to continue.</p>
      <div className="row g-4">
        {portals.map((p) => (
          <div key={p.href} className="col-md-6">
            <Link
              href={p.href}
              className="card text-decoration-none h-100 shadow-sm border-0"
              style={{ backgroundColor: 'var(--surface-color)', color: 'inherit' }}
            >
              <div className="card-body">
                <h5 className="card-title">{p.label}</h5>
                <p className="card-text text-muted small mb-0">{p.description}</p>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  )
}
