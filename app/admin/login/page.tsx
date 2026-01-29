'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Mail, Lock, LogIn, Eye, EyeOff } from 'lucide-react'
import { authApi } from '@/lib/api'

export default function LoginPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  })
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    const response = await authApi.login(formData)
    if (response.success && response.data?.token) {
      localStorage.setItem('token', response.data.token)
      localStorage.setItem('user', JSON.stringify(response.data.user || {}))
      if (response.data.refreshToken) {
        localStorage.setItem('refresh_token', response.data.refreshToken)
      }
      router.push('/admin/dashboard')
    } else {
      setError(response.message || 'Invalid email or password')
    }
    setLoading(false)
  }

  return (
    <div className="auth-page d-flex align-items-center justify-content-center" style={{ minHeight: '100vh', backgroundColor: 'var(--background-color)' }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div 
              className="card shadow-lg border-0"
              style={{ backgroundColor: 'var(--surface-color)', borderRadius: '16px' }}
            >
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <h2 className="mb-2" style={{ color: 'var(--heading-color)' }}>Admin Login</h2>
                  <p className="text-muted">Sign in to access the admin panel</p>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    {error}
                  </div>
                )}

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">Email Address</label>
                    <div className="input-group">
                      <span className="input-group-text" style={{ backgroundColor: 'var(--background-color)' }}>
                        <Mail size={18} style={{ color: 'var(--accent-color)' }} />
                      </span>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="admin@smarteduops.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                      <span className="input-group-text" style={{ backgroundColor: 'var(--background-color)' }}>
                        <Lock size={18} style={{ color: 'var(--accent-color)' }} />
                      </span>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className="form-control"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{ borderColor: 'var(--background-color)' }}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                  </div>

                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <div className="form-check">
                      <input className="form-check-input" type="checkbox" id="remember" />
                      <label className="form-check-label" htmlFor="remember">
                        Remember me
                      </label>
                    </div>
                    <Link 
                      href="/admin/forgot-password"
                      style={{ color: 'var(--accent-color)', textDecoration: 'none', fontSize: '0.875rem' }}
                    >
                      Forgot password?
                    </Link>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                    style={{ height: '48px' }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Signing in...
                      </>
                    ) : (
                      <>
                        <LogIn size={18} className="me-2" />
                        Sign In
                      </>
                    )}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
