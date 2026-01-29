'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Mail, ArrowLeft, Send } from 'lucide-react'

export default function ForgotPasswordPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [email, setEmail] = useState('')
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      // TODO: Replace with actual API call
      console.log('Sending password reset:', email)
      
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      setSuccess(true)
    } catch (error) {
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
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
                  <div 
                    className="d-inline-flex align-items-center justify-content-center mb-3"
                    style={{ 
                      width: '64px', 
                      height: '64px', 
                      borderRadius: '50%', 
                      backgroundColor: 'rgba(4, 65, 95, 0.1)' 
                    }}
                  >
                    <Mail size={32} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <h2 className="mb-2" style={{ color: 'var(--heading-color)' }}>Forgot Password?</h2>
                  <p className="text-muted">
                    {success 
                      ? 'Check your email for reset instructions'
                      : 'Enter your email address and we\'ll send you a code to reset your password'
                    }
                  </p>
                </div>

                {success ? (
                  <div className="text-center">
                    <div className="alert alert-success" role="alert">
                      Password reset code has been sent to your email address.
                    </div>
                    <Link 
                      href="/admin/otp"
                      className="btn btn-primary w-100 mt-3"
                    >
                      Enter OTP Code
                    </Link>
                    <Link 
                      href="/admin/login"
                      className="btn btn-link w-100 mt-2"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      Back to Login
                    </Link>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                      <label className="form-label">Email Address</label>
                      <div className="input-group">
                        <span className="input-group-text" style={{ backgroundColor: 'var(--background-color)' }}>
                          <Mail size={18} style={{ color: 'var(--accent-color)' }} />
                        </span>
                        <input
                          type="email"
                          className="form-control"
                          placeholder="admin@smarteduops.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="btn btn-primary w-100 mb-3"
                      disabled={loading}
                      style={{ height: '48px' }}
                    >
                      {loading ? (
                        <>
                          <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                          Sending...
                        </>
                      ) : (
                        <>
                          <Send size={18} className="me-2" />
                          Send Reset Code
                        </>
                      )}
                    </button>

                    <Link 
                      href="/admin/login"
                      className="btn btn-link w-100 d-flex align-items-center justify-content-center"
                      style={{ color: 'var(--accent-color)' }}
                    >
                      <ArrowLeft size={18} className="me-2" />
                      Back to Login
                    </Link>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
