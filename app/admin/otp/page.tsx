'use client'

import { useState, useRef } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, CheckCircle } from 'lucide-react'

export default function OtpPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  const handleChange = (index: number, value: string) => {
    if (value.length > 1) return
    
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    const newOtp = [...otp]
    for (let i = 0; i < pastedData.length; i++) {
      if (i < 6) {
        newOtp[i] = pastedData[i]
      }
    }
    setOtp(newOtp)
    inputRefs.current[Math.min(pastedData.length, 5)]?.focus()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const otpCode = otp.join('')
    
    if (otpCode.length !== 6) {
      return
    }

    setLoading(true)

    try {
      // TODO: Replace with actual API call
      console.log('Verifying OTP:', otpCode)
      
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      // Redirect to recover password page
      router.push('/admin/recover-password?otp=' + otpCode)
    } catch (error) {
      console.error('Error:', error)
      alert('Invalid OTP code. Please try again.')
      setOtp(['', '', '', '', '', ''])
      inputRefs.current[0]?.focus()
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
                    <CheckCircle size={32} style={{ color: 'var(--accent-color)' }} />
                  </div>
                  <h2 className="mb-2" style={{ color: 'var(--heading-color)' }}>Enter OTP Code</h2>
                  <p className="text-muted">
                    We've sent a 6-digit code to your email. Please enter it below.
                  </p>
                </div>

                <form onSubmit={handleSubmit}>
                  <div className="mb-4">
                    <div className="d-flex justify-content-center gap-2">
                      {otp.map((digit, index) => (
                        <input
                          key={index}
                          ref={(el) => {
                            inputRefs.current[index] = el
                          }}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          className="form-control text-center"
                          style={{ 
                            width: '48px', 
                            height: '56px', 
                            fontSize: '24px',
                            fontWeight: '600'
                          }}
                          value={digit}
                          onChange={(e) => handleChange(index, e.target.value.replace(/\D/g, ''))}
                          onKeyDown={(e) => handleKeyDown(index, e)}
                          onPaste={handlePaste}
                          required
                        />
                      ))}
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary w-100 mb-3"
                    disabled={loading || otp.join('').length !== 6}
                    style={{ height: '48px' }}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Verifying...
                      </>
                    ) : (
                      'Verify Code'
                    )}
                  </button>

                  <div className="text-center mb-3">
                    <Link 
                      href="/admin/forgot-password"
                      style={{ color: 'var(--accent-color)', textDecoration: 'none', fontSize: '0.875rem' }}
                    >
                      Resend Code
                    </Link>
                  </div>

                  <Link 
                    href="/admin/login"
                    className="btn btn-link w-100 d-flex align-items-center justify-content-center"
                    style={{ color: 'var(--accent-color)' }}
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
