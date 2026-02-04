'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { studentApi } from '@/lib/api'

const PORTAL_BASE = '/portal/students'

export default function StudentsDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [dashData, setDashData] = useState<any>({})
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const dashRes = await studentApi.loadDash()
      if (dashRes.success && dashRes.data) setDashData(dashRes.data)
      if (!dashRes.success) {
        setError(dashRes.message || 'Failed to load dashboard')
        setTimeout(() => router.push('/portal/login?role=students'), 2000)
      }
      setLoading(false)
    }
    load()
  }, [router])

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center min-vh-50 py-5">
        <div className="spinner-border text-primary mb-3" role="status" />
        <p className="text-muted">Loading your dashboard...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="alert alert-warning">
        {error}. Redirecting to login...
      </div>
    )
  }

  return (
    <div className="container-xxl">
      <h1 className="h4 mb-4">Student Dashboard</h1>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted mb-1">Timetable</h6>
              <p className="mb-0 small">View your schedule</p>
              <Link className="btn btn-sm btn-primary mt-2" href={`${PORTAL_BASE}/dashboard/timetable`}>
                View timetable
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted mb-1">Homework</h6>
              <p className="mb-0 small">Assignments & submissions</p>
              <Link className="btn btn-sm btn-outline-primary mt-2" href={`${PORTAL_BASE}/dashboard/homework`}>
                Homework
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted mb-1">Exams & results</h6>
              <p className="mb-0 small">Schedule and results</p>
              <Link className="btn btn-sm btn-outline-primary mt-2" href={`${PORTAL_BASE}/dashboard/exam-results`}>
                Results
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">Quick links</div>
        <div className="card-body">
          <div className="row g-2">
            <div className="col-auto">
              <Link className="btn btn-primary" href={`${PORTAL_BASE}/dashboard/attendance`}>My attendance</Link>
            </div>
            <div className="col-auto">
              <Link className="btn btn-outline-primary" href={`${PORTAL_BASE}/dashboard/fees`}>Fees</Link>
            </div>
            <div className="col-auto">
              <Link className="btn btn-outline-primary" href={`${PORTAL_BASE}/dashboard/notifications`}>Notifications</Link>
            </div>
            <div className="col-auto">
              <Link className="btn btn-outline-primary" href={`${PORTAL_BASE}/dashboard/profile`}>My profile</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
