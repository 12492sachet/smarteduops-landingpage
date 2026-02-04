'use client'

interface PlaceholderPageProps {
  title: string
  description?: string
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="card shadow-sm border-0" style={{ backgroundColor: 'var(--surface-color)' }}>
      <div className="card-body text-center py-5">
        <h3 className="mb-3" style={{ color: 'var(--heading-color)' }}>{title}</h3>
        <p className="text-muted mb-0">
          {description || 'This section is available in the admin. Configure and manage content here.'}
        </p>
      </div>
    </div>
  )
}
