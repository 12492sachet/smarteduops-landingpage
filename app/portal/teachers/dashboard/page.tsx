'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { teacherApi } from '@/lib/api'

const PORTAL_BASE = '/portal/teachers'

export default function TeachersDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [dashData, setDashData] = useState<any>({})
  const [classes, setClasses] = useState<any[]>([])
  const [error, setError] = useState('')

  useEffect(() => {
    const load = async () => {
      const [dashRes, classesRes] = await Promise.all([
        teacherApi.loadDash(),
        teacherApi.loadClasses().catch(() => ({ success: false, data: [] })),
      ])
      if (dashRes.success && dashRes.data) setDashData(dashRes.data)
      if (!dashRes.success) {
        setError(dashRes.message || 'Failed to load dashboard')
        setTimeout(() => router.push('/portal/login?role=teachers'), 2000)
      }
      if (classesRes.success && Array.isArray(classesRes.data)) setClasses(classesRes.data)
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
      <h1 className="h4 mb-4">Teacher Dashboard</h1>

      <div className="row g-4 mb-4">
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted mb-1">My Classes</h6>
              <p className="mb-0 fs-4 fw-bold">{Array.isArray(classes) ? classes.length : dashData.classCount ?? 0}</p>
              <Link className="btn btn-sm btn-outline-primary mt-2" href={`${PORTAL_BASE}/dashboard/schedule/timetable`}>
                View timetable
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted mb-1">Students</h6>
              <p className="mb-0 fs-4 fw-bold">{dashData.studentCount ?? '-'}</p>
              <Link className="btn btn-sm btn-outline-primary mt-2" href={`${PORTAL_BASE}/dashboard/students`}>
                Student list
              </Link>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h6 className="text-muted mb-1">Attendance</h6>
              <p className="mb-0 fs-4 fw-bold">Today</p>
              <Link className="btn btn-sm btn-outline-primary mt-2" href={`${PORTAL_BASE}/dashboard/attendance/mark`}>
                Mark attendance
              </Link>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-header">Quick actions</div>
        <div className="card-body">
          <div className="row g-2">
            <div className="col-auto">
              <Link className="btn btn-primary" href={`${PORTAL_BASE}/dashboard/homework/assign`}>Assign homework</Link>
            </div>
            <div className="col-auto">
              <Link className="btn btn-outline-primary" href={`${PORTAL_BASE}/dashboard/grades/enter`}>Enter grades</Link>
            </div>
            <div className="col-auto">
              <Link className="btn btn-outline-primary" href={`${PORTAL_BASE}/dashboard/assessments/create`}>Create exam</Link>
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
