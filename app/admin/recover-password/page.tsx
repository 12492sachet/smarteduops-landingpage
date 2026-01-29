'use client'

import { Suspense, useState, useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Lock, Eye, EyeOff, CheckCircle, ArrowLeft } from 'lucide-react'

function RecoverPasswordPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [success, setSuccess] = useState(false)

  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  })

  const [errors, setErrors] = useState<{
    password?: string
    confirmPassword?: string
  }>({})

  useEffect(() => {
    const otp = searchParams.get('otp')
    if (!otp) {
      router.push('/admin/forgot-password')
    }
  }, [searchParams, router])

  const validateForm = () => {
    const newErrors: {
      password?: string
      confirmPassword?: string
    } = {}

    if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) return

    setLoading(true)

    try {
      const otp = searchParams.get('otp')

      // TODO: replace with real API call
      console.log('Resetting password with OTP:', otp)

      await new Promise(resolve => setTimeout(resolve, 1000))

      setSuccess(true)

      setTimeout(() => {
        router.push('/admin/login')
      }, 2000)
    } catch (error) {
      console.error(error)
      alert('Failed to reset password. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (success) {
    return (
      <div
        className="auth-page d-flex align-items-center justify-content-center"
        style={{ minHeight: '100vh', backgroundColor: 'var(--background-color)' }}
      >
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-md-5 col-lg-4">
              <div
                className="card shadow-lg border-0"
                style={{
                  backgroundColor: 'var(--surface-color)',
                  borderRadius: '16px',
                }}
              >
                <div className="card-body p-5 text-center">
                  <div
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(25, 135, 84, 0.1)',
                    }}
                  >
                    <CheckCircle size={32} style={{ color: '#198754' }} />
                  </div>
                  <h2 className="mb-2">Password Reset Successful!</h2>
                  <p className="text-muted mb-4">
                    Your password has been reset. Redirecting to login...
                  </p>
                  <Link href="/admin/login" className="btn btn-primary">
                    Go to Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div
      className="auth-page d-flex align-items-center justify-content-center"
      style={{ minHeight: '100vh', backgroundColor: 'var(--background-color)' }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-5 col-lg-4">
            <div
              className="card shadow-lg border-0"
              style={{
                backgroundColor: 'var(--surface-color)',
                borderRadius: '16px',
              }}
            >
              <div className="card-body p-5">
                <div className="text-center mb-4">
                  <div
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: '64px',
                      height: '64px',
                      borderRadius: '50%',
                      backgroundColor: 'rgba(4, 65, 95, 0.1)',
                    }}
                  >
                    <Lock size={32} />
                  </div>
                  <h2 className="mb-2">Recover Password</h2>
                  <p className="text-muted">
                    Enter your new password below
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label">New Password</label>
                    <div className="input-group">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        className={`form-control ${
                          errors.password ? 'is-invalid' : ''
                        }`}
                        value={formData.password}
                        onChange={e =>
                          setFormData({
                            ...formData,
                            password: e.target.value,
                          })
                        }
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                      </button>
                    </div>
                    {errors.password && (
                      <div className="invalid-feedback d-block">
                        {errors.password}
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <label className="form-label">Confirm Password</label>
                    <div className="input-group">
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        className={`form-control ${
                          errors.confirmPassword ? 'is-invalid' : ''
                        }`}
                        value={formData.confirmPassword}
                        onChange={e =>
                          setFormData({
                            ...formData,
                            confirmPassword: e.target.value,
                          })
                        }
                        required
                      />
                      <button
                        type="button"
                        className="btn btn-outline-secondary"
                        onClick={() =>
                          setShowConfirmPassword(!showConfirmPassword)
                        }
                      >
                        {showConfirmPassword ? (
                          <EyeOff size={18} />
                        ) : (
                          <Eye size={18} />
                        )}
                      </button>
                    </div>
                    {errors.confirmPassword && (
                      <div className="invalid-feedback d-block">
                        {errors.confirmPassword}
                      </div>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100"
                    disabled={loading}
                  >
                    {loading ? 'Resetting…' : 'Reset Password'}
                  </button>

                  <Link
                    href="/admin/login"
                    className="btn btn-link w-100 mt-3 d-flex align-items-center justify-content-center"
                  >
                    <ArrowLeft size={18} className="me-2" />
                    Back to Login
                  </Link>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function RecoverPasswordPage() {
  return (
    <Suspense
      fallback={
        <div
          className="auth-page d-flex align-items-center justify-content-center"
          style={{ minHeight: '100vh' }}
        >
          <div className="spinner-border text-primary" role="status" />
        </div>
      }
    >
      <RecoverPasswordPageContent />
    </Suspense>
  )
}
