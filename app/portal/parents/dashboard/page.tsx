'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'
import { parentApi, authApi } from '@/lib/api'
import { useRouter } from 'next/navigation'
import { School, Bell } from 'lucide-react'

dayjs.extend(relativeTime)

const PORTAL_BASE = '/portal/parents'

export default function ParentsDashboardPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [parentData, setParentData] = useState<any>({})
  const [children, setChildren] = useState<any[]>([])
  const [activeChild, setActiveChild] = useState<any>(null)
  const [feeStructure, setFeeStructure] = useState<any[]>([])
  const [paid, setPaid] = useState(0)
  const [attendance, setAttendance] = useState<any>({ present: 0, absent: 0, late: 0, total: 0, details: [] })
  const [notifications, setNotifications] = useState<any[]>([])
  const [totalUnread, setTotalUnread] = useState(0)
  const [academicPerformance, setAcademicPerformance] = useState<any>({ performance: [], overallGrade: '-', attendance: '-' })
  const [academicYears, setAcademicYears] = useState<string[]>([])
  const [selectedYear, setSelectedYear] = useState('')
  const [selectedTerm, setSelectedTerm] = useState<number | ''>(1)
  const [tabValue, setTabValue] = useState('overview')
  const [parentEditData, setParentEditData] = useState({ firstName: '', lastName: '', email: '', phone: '' })
  const [passwordEditData, setPasswordEditData] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' })

  const totalFees = feeStructure.reduce((sum: number, f: any) => sum + (parseInt(f.amount, 10) || 0), 0)
  const pendingFees = totalFees - paid
  const paymentProgress = totalFees ? (paid / totalFees) * 100 : 0

  useEffect(() => {
    const load = async () => {
      const [dashRes, childRes, feesRes, paidRes, attRes] = await Promise.all([
        parentApi.loadDash(),
        parentApi.loadChild(),
        parentApi.loadChildFees(),
        parentApi.loadTotalPaid(),
        parentApi.loadAttendance(),
      ])
      if (dashRes.success && dashRes.data) {
        setParentData(dashRes.data)
        const name = (dashRes.data.parentName || '').split(' ')
        setParentEditData({
          firstName: name[0] || '',
          lastName: name[1] || '',
          phone: dashRes.data.phone || '',
          email: dashRes.data.email || '',
        })
      }
      if (!dashRes.success) setTimeout(() => router.push('/portal'), 3000)
      if (childRes.success && Array.isArray(childRes.data)) {
        setChildren(childRes.data)
        setActiveChild(childRes.data[0] || null)
      } else if (childRes.success && childRes.data) {
        setChildren([childRes.data])
        setActiveChild(childRes.data)
      }
      if (feesRes.success && Array.isArray(feesRes.data)) setFeeStructure(feesRes.data)
      if (paidRes.success && paidRes.data != null) setPaid(Number(paidRes.data.sum) || 0)
      if (attRes.success && attRes.data) setAttendance(attRes.data)
      setLoading(false)
    }
    load()
  }, [router])

  useEffect(() => {
    const loadYears = async () => {
      const res = await parentApi.loadExamsAcademisYears()
      if (res.success && Array.isArray(res.data) && res.data.length) {
        setAcademicYears(res.data)
        setSelectedYear(res.data[0])
      }
    }
    loadYears()
  }, [])

  useEffect(() => {
    if (!selectedYear || selectedTerm === '') return
    const loadResults = async () => {
      const res = await parentApi.loadResults({ academicYear: selectedYear, term: selectedTerm })
      if (res.success && res.data) setAcademicPerformance(res.data)
    }
    loadResults()
  }, [selectedYear, selectedTerm])

  useEffect(() => {
    const loadNotifs = async () => {
      const res = await authApi.loadAnnouncements()
      if (res.success && res.data?.data) {
        setNotifications(res.data.data)
        setTotalUnread(res.data.meta?.totalUnread || 0)
      }
    }
    loadNotifs()
  }, [])

  const handleMarkAsRead = async (id: any) => {
    const res = await authApi.markAnnouncementAsRead({ id })
    if (res.success) {
      setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, isUnread: false } : n)))
      setTotalUnread((n) => Math.max(0, n - 1))
    }
  }

  const handleEditAccount = async (e: React.FormEvent) => {
    e.preventDefault()
    await parentApi.editAccount(parentEditData)
  }

  const handleEditPassword = async (e: React.FormEvent) => {
    e.preventDefault()
    if (passwordEditData.newPassword !== passwordEditData.confirmNewPassword) return
    await parentApi.editPassword(passwordEditData)
  }

  if (loading) {
    return (
      <div className="d-flex flex-column align-items-center justify-content-center min-vh-50 py-5">
        <div className="spinner-border text-primary mb-3" role="status" />
        <p className="text-muted">Preparing your dashboard...</p>
      </div>
    )
  }

  const tabs = [
    { value: 'overview', label: 'Overview' },
    { value: 'fees', label: 'Fees' },
    { value: 'academics', label: 'Academics' },
    { value: 'attendance', label: 'Attendance' },
    { value: 'profile', label: 'Profile' },
  ]

  return (
    <div className="container-xxl">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="h4 mb-0">Parent Dashboard</h1>
        <div className="dropdown">
          <button
            type="button"
            className="btn btn-link p-0 position-relative text-body"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            <Bell size={22} />
            {totalUnread > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger" style={{ fontSize: '0.65rem' }}>
                {totalUnread}
              </span>
            )}
          </button>
          <ul className="dropdown-menu dropdown-menu-end shadow">
            <li className="dropdown-header">Notifications</li>
            {notifications.length === 0 ? (
              <li><span className="dropdown-item text-muted">No notifications</span></li>
            ) : (
              notifications.slice(0, 5).map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    className={`dropdown-item ${n.isUnread ? 'fw-bold' : ''}`}
                    onClick={() => handleMarkAsRead(n.id)}
                  >
                    <small>{n.title}</small>
                    <br />
                    <small className="text-muted">{dayjs(n.createdAt).fromNow()}</small>
                  </button>
                </li>
              ))
            )}
          </ul>
        </div>
      </div>

      <ul className="nav nav-tabs mb-4">
        {tabs.map((t) => (
          <li key={t.value} className="nav-item">
            <button
              type="button"
              className={`nav-link ${tabValue === t.value ? 'active' : ''}`}
              onClick={() => setTabValue(t.value)}
            >
              {t.label}
            </button>
          </li>
        ))}
      </ul>

      {tabValue === 'overview' && (
        <>
          {activeChild && (
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <div className="row align-items-center">
                  <div className="col-auto">
                    <div
                      className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                      style={{ width: 64, height: 64 }}
                    >
                      <span className="fs-4">{activeChild.name?.charAt(0) || '?'}</span>
                    </div>
                  </div>
                  <div className="col">
                    <h5 className="mb-1">{activeChild.name}</h5>
                    <p className="text-muted mb-0 small">{activeChild.class} · {activeChild.admissionNumber}</p>
                  </div>
                </div>
              </div>
            </div>
          )}
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card shadow-sm h-100">
                <div className="card-header bg-transparent">Fee Summary</div>
                <div className="card-body">
                  <div className="mb-3">
                    <div className="d-flex justify-content-between small text-muted mb-1">
                      <span>Progress</span>
                      <span>{Math.round(paymentProgress)}%</span>
                    </div>
                    <div className="progress" style={{ height: 8 }}>
                      <div className="progress-bar" style={{ width: `${paymentProgress}%` }} />
                    </div>
                  </div>
                  <p className="mb-0">Paid: <strong>{paid.toLocaleString()}</strong> · Pending: <strong>{pendingFees.toLocaleString()}</strong></p>
                  <Link className="btn btn-sm btn-primary mt-2" href={`${PORTAL_BASE}/dashboard/fees`}>View fees</Link>
                </div>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card shadow-sm h-100">
                <div className="card-header bg-transparent">Academic Performance</div>
                <div className="card-body">
                  <p className="mb-1">Overall: <strong>{academicPerformance.overallGrade || '-'}</strong></p>
                  <p className="text-muted small mb-0">Attendance: {academicPerformance.attendance ?? '-'}%</p>
                  <Link className="btn btn-sm btn-outline-primary mt-2" href={`${PORTAL_BASE}/dashboard/exam-results`}>View results</Link>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {tabValue === 'fees' && (
        <div className="card shadow-sm">
          <div className="card-header">Fees</div>
          <div className="card-body">
            <p>Total: <strong>{totalFees.toLocaleString()}</strong> · Paid: <strong>{paid.toLocaleString()}</strong> · Pending: <strong>{pendingFees.toLocaleString()}</strong></p>
            <div className="table-responsive">
              <table className="table table-sm">
                <thead><tr><th>Item</th><th>Amount</th><th>Term</th></tr></thead>
                <tbody>
                  {feeStructure.map((f: any, i: number) => (
                    <tr key={i}>
                      <td>{f.title}</td>
                      <td>{(f.amount || 0).toLocaleString()}</td>
                      <td>{f.term}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link className="btn btn-primary" href={`${PORTAL_BASE}/dashboard/payment-history`}>Payment history</Link>
          </div>
        </div>
      )}

      {tabValue === 'academics' && (
        <div className="card shadow-sm">
          <div className="card-header">Academic Performance</div>
          <div className="card-body">
            <div className="row g-2 mb-3">
              <div className="col-auto">
                <select className="form-select form-select-sm" value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)}>
                  {academicYears.map((y) => <option key={y} value={y}>{y}</option>)}
                </select>
              </div>
              <div className="col-auto">
                <select className="form-select form-select-sm" value={String(selectedTerm)} onChange={(e) => setSelectedTerm(e.target.value ? Number(e.target.value) : '')}>
                  <option value="1">Term 1</option>
                  <option value="2">Term 2</option>
                  <option value="3">Term 3</option>
                </select>
              </div>
            </div>
            <div className="table-responsive">
              <table className="table table-sm">
                <thead><tr><th>Subject</th><th>Grade</th></tr></thead>
                <tbody>
                  {(academicPerformance.performance || []).map((s: any, i: number) => (
                    <tr key={i}><td>{s.subject}</td><td>{s.grade || '-'}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {tabValue === 'attendance' && (
        <div className="card shadow-sm">
          <div className="card-header">Attendance</div>
          <div className="card-body">
            <div className="row g-3 mb-3">
              <div className="col"><div className="p-3 bg-success bg-opacity-10 rounded"><strong>{attendance.present}</strong> Present</div></div>
              <div className="col"><div className="p-3 bg-danger bg-opacity-10 rounded"><strong>{attendance.absent}</strong> Absent</div></div>
              <div className="col"><div className="p-3 bg-warning bg-opacity-10 rounded"><strong>{attendance.late}</strong> Late</div></div>
            </div>
            <p className="text-muted small mb-0">Details are loaded from the portal API when available.</p>
          </div>
        </div>
      )}

      {tabValue === 'profile' && (
        <div className="row g-4">
          <div className="col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header">Profile</div>
              <div className="card-body">
                <form onSubmit={handleEditAccount}>
                  <div className="mb-2">
                    <label className="form-label">First name</label>
                    <input type="text" className="form-control" value={parentEditData.firstName} onChange={(e) => setParentEditData({ ...parentEditData, firstName: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Last name</label>
                    <input type="text" className="form-control" value={parentEditData.lastName} onChange={(e) => setParentEditData({ ...parentEditData, lastName: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Email</label>
                    <input type="email" className="form-control" value={parentEditData.email} onChange={(e) => setParentEditData({ ...parentEditData, email: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Phone</label>
                    <input type="tel" className="form-control" value={parentEditData.phone} readOnly />
                  </div>
                  <button type="submit" className="btn btn-primary">Save profile</button>
                </form>
              </div>
            </div>
          </div>
          <div className="col-lg-6">
            <div className="card shadow-sm">
              <div className="card-header">Change password</div>
              <div className="card-body">
                <form onSubmit={handleEditPassword}>
                  <div className="mb-2">
                    <label className="form-label">Current password</label>
                    <input type="password" className="form-control" value={passwordEditData.currentPassword} onChange={(e) => setPasswordEditData({ ...passwordEditData, currentPassword: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">New password</label>
                    <input type="password" className="form-control" value={passwordEditData.newPassword} onChange={(e) => setPasswordEditData({ ...passwordEditData, newPassword: e.target.value })} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Confirm new password</label>
                    <input type="password" className="form-control" value={passwordEditData.confirmNewPassword} onChange={(e) => setPasswordEditData({ ...passwordEditData, confirmNewPassword: e.target.value })} />
                  </div>
                  <button type="submit" className="btn btn-primary">Change password</button>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
