'use client'

import { useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Mail, Lock, User, LogIn, Users, GraduationCap, School } from 'lucide-react'
import { portalAuthApi } from '@/lib/api'

type PortalRole = 'parents' | 'teachers' | 'students'

const ROLE_CONFIG: Record<PortalRole, { label: string; dashboard: string; icon: typeof Users }> = {
  parents: { label: 'Parent', dashboard: '/portal/parents/dashboard', icon: Users },
  teachers: { label: 'Teacher', dashboard: '/portal/teachers/dashboard', icon: GraduationCap },
  students: { label: 'Student', dashboard: '/portal/students/dashboard', icon: School },
}

export default function PortalLoginPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const roleParam = (searchParams.get('role') as PortalRole) || 'parents'
  const [role, setRole] = useState<PortalRole>(roleParam in ROLE_CONFIG ? roleParam : 'parents')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const [parentForm, setParentForm] = useState({ admissionNumber: '', password: '' })
  const [teacherForm, setTeacherForm] = useState({ email: '', password: '' })
  const [studentForm, setStudentForm] = useState({ admissionNumber: '', password: '' })

  useEffect(() => {
    if (roleParam in ROLE_CONFIG) setRole(roleParam as PortalRole)
  }, [roleParam])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      let res
      if (role === 'parents') {
        res = await portalAuthApi.parentLogin({
          admissionNumber: parentForm.admissionNumber.trim() || undefined,
          phone: parentForm.admissionNumber.trim() || undefined,
          password: parentForm.password,
        })
      } else if (role === 'teachers') {
        res = await portalAuthApi.teacherLogin(teacherForm)
      } else {
        res = await portalAuthApi.studentLogin(studentForm)
      }
      if (res.success) {
        const destination = returnUrl && returnUrl.startsWith('/portal/') ? returnUrl : ROLE_CONFIG[role].dashboard
        router.push(destination)
        return
      }
      setError(res.message || 'Login failed')
    } catch (err: any) {
      setError(err?.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light py-5">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="card shadow border-0 rounded-3">
              <div className="card-body p-4 p-md-5">
                <div className="text-center mb-4">
                  <h2 className="h4 mb-2">Portal Login</h2>
                  <p className="text-muted small">Sign in to your school portal</p>
                </div>

                <ul className="nav nav-pills nav-fill mb-4">
                  {(Object.keys(ROLE_CONFIG) as PortalRole[]).map((r) => {
                    const Icon = ROLE_CONFIG[r].icon
                    return (
                      <li key={r} className="nav-item">
                        <button
                          type="button"
                          className={`nav-link rounded ${role === r ? 'active' : ''}`}
                          onClick={() => { setRole(r); setError(''); }}
                        >
                          <Icon size={18} className="d-block mx-auto mb-1" />
                          {ROLE_CONFIG[r].label}
                        </button>
                      </li>
                    )
                  })}
                </ul>

                {error && (
                  <div className="alert alert-danger py-2" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  {role === 'parents' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Admission number or phone</label>
                        <div className="input-group">
                          <span className="input-group-text"><User size={18} /></span>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Child's admission no. or your phone"
                            value={parentForm.admissionNumber}
                            onChange={(e) => setParentForm((f) => ({ ...f, admissionNumber: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <div className="input-group">
                          <span className="input-group-text"><Lock size={18} /></span>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={parentForm.password}
                            onChange={(e) => setParentForm((f) => ({ ...f, password: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}
                  {role === 'teachers' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Email</label>
                        <div className="input-group">
                          <span className="input-group-text"><Mail size={18} /></span>
                          <input
                            type="email"
                            className="form-control"
                            placeholder="teacher@school.com"
                            value={teacherForm.email}
                            onChange={(e) => setTeacherForm((f) => ({ ...f, email: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <div className="input-group">
                          <span className="input-group-text"><Lock size={18} /></span>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={teacherForm.password}
                            onChange={(e) => setTeacherForm((f) => ({ ...f, password: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}
                  {role === 'students' && (
                    <>
                      <div className="mb-3">
                        <label className="form-label">Admission number</label>
                        <div className="input-group">
                          <span className="input-group-text"><User size={18} /></span>
                          <input
                            type="text"
                            className="form-control"
                            placeholder="Your admission number"
                            value={studentForm.admissionNumber}
                            onChange={(e) => setStudentForm((f) => ({ ...f, admissionNumber: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                      <div className="mb-3">
                        <label className="form-label">Password</label>
                        <div className="input-group">
                          <span className="input-group-text"><Lock size={18} /></span>
                          <input
                            type="password"
                            className="form-control"
                            placeholder="Password"
                            value={studentForm.password}
                            onChange={(e) => setStudentForm((f) => ({ ...f, password: e.target.value }))}
                            required
                          />
                        </div>
                      </div>
                    </>
                  )}

                  <button type="submit" className="btn btn-primary w-100 mb-2" disabled={loading}>
                    {loading ? (
                      <span className="spinner-border spinner-border-sm me-2" />
                    ) : (
                      <LogIn size={18} className="me-2" />
                    )}
                    Sign in
                  </button>
                </form>

                <div className="text-center mt-3">
                  <Link href="/portal" className="text-muted small">Back to portal choice</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
