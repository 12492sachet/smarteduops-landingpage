'use client'

import { useState } from 'react'
import Link from 'next/link'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { publicOnboardingApi } from '@/lib/api'

export default function SchoolSetupPage() {
  const [currentStep, setCurrentStep] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  
  // Initialize state with your exact structure
  const [formData, setFormData] = useState({
    organization: {
      name: '',
      subdomain: '',
      contactEmail: '',
      contactPhone: '',
      country: 'KE',
      timezone: 'Africa/Nairobi',
      currency: 'KES'
    },
    admin_user: {
      email: '',
      password: '',
      firstName: '',
      lastName: '',
      phone: '',
      address: '',
      avatarUrl: null,
      role: 'admin'
    },
    settings: {
      schoolName: '',
      schoolMotto: '',
      schoolDescription: '',
      schoolLogoUrl: '/uploads/logo.png',
      schoolFaviconUrl: '/uploads/favicon.ico',
      contactEmail: '',
      contactPhone: '',
      contactAddress: '',
      defaultLanguage: 'en',
      theme: 'dark',
      primaryColor: '#b30000',
      secondaryColor: '#010057',
      bannerEnabled: true,
      bannerText: '',
      bannerColor: '#ff6600',
      enable2FA: true,
      passwordMinLength: 8,
      passwordRequireSpecial: true,
      smtpHost: '',
      smtpUsername: '',
      smtpPassword: '',
      emailSenderName: '',
      backupEnabled: true,
      fileUploadLimitMb: 20
    },
    branches: [
      { name: '', code: '', is_default: true }
    ],
    subscription: {
      plan_id: 2,
      billing_cycle: 'monthly',
      trial_days: 14,
      auto_renew: true,
      payment_method: 'mpesa',
      payment_reference: null
    },
    metadata: {
      source: 'landing_page',
      sales_agent: 'self_signup',
      notes: 'Signed up via website'
    }
  })

  const totalSteps = 4
  const progress = ((currentStep + 1) / totalSteps) * 100

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    const inputValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: inputValue
        }
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        organization: {
          ...prev.organization,
          [name]: inputValue
        }
      }))
    }
  }

  const handleAdminInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      admin_user: {
        ...prev.admin_user,
        [name]: value
      }
    }))
  }

  const handleSettingsChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    const inputValue = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    
    setFormData(prev => ({
      ...prev,
      settings: {
        ...prev.settings,
        [name]: inputValue
      }
    }))
  }

  const handleBranchChange = (index: number, field: string, value: string) => {
    const newBranches = [...formData.branches]
    newBranches[index] = { ...newBranches[index], [field]: value }
    setFormData(prev => ({ ...prev, branches: newBranches }))
  }

  const addBranch = () => {
    setFormData(prev => ({
      ...prev,
      branches: [...prev.branches, { name: '', code: '', is_default: false }]
    }))
  }

  const removeBranch = (index: number) => {
    if (formData.branches.length > 1) {
      const newBranches = formData.branches.filter((_, i) => i !== index)
      setFormData(prev => ({ ...prev, branches: newBranches }))
    }
  }

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    setSuccess('')
    
        const response = await publicOnboardingApi.schoolOnboard(formData)
      if (response.success) {
        setSuccess('School setup completed successfully! Redirecting to login...')
        setTimeout(() => {
          window.location.href = '/admin/login'
        }, 2000)
      } else {
        setError(response.message || 'Failed to submit form. Please try again.')
      }
  }

  // Render current step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card p-4">
                <h3 className="text-center mb-4">Organization Details</h3>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">Organization Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="name"
                      value={formData.organization.name}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, name: e.target.value }
                      }))}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Subdomain *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="subdomain"
                      value={formData.organization.subdomain}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, subdomain: e.target.value }
                      }))}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Contact Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="contactEmail"
                      value={formData.organization.contactEmail}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, contactEmail: e.target.value }
                      }))}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Contact Phone *</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="contactPhone"
                      value={formData.organization.contactPhone}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, contactPhone: e.target.value }
                      }))}
                      required
                    />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Country</label>
                    <select
                      className="form-select"
                      name="country"
                      value={formData.organization.country}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, country: e.target.value }
                      }))}
                    >
                      <option value="KE">Kenya</option>
                      <option value="TZ">Tanzania</option>
                      <option value="UG">Uganda</option>
                      <option value="RW">Rwanda</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Timezone</label>
                    <select
                      className="form-select"
                      name="timezone"
                      value={formData.organization.timezone}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, timezone: e.target.value }
                      }))}
                    >
                      <option value="Africa/Nairobi">Africa/Nairobi</option>
                      <option value="Africa/Dar_es_Salaam">Africa/Dar_es_Salaam</option>
                      <option value="Africa/Kampala">Africa/Kampala</option>
                    </select>
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Currency</label>
                    <select
                      className="form-select"
                      name="currency"
                      value={formData.organization.currency}
                      onChange={(e) => setFormData(prev => ({
                        ...prev,
                        organization: { ...prev.organization, currency: e.target.value }
                      }))}
                    >
                      <option value="KES">KES</option>
                      <option value="TZS">TZS</option>
                      <option value="UGX">UGX</option>
                      <option value="RWF">RWF</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case 1:
        return (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card p-4">
                <h3 className="text-center mb-4">Admin Account</h3>
                <div className="row g-3">
                  <div className="col-md-6">
                    <label className="form-label">First Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="firstName"
                      value={formData.admin_user.firstName}
                      onChange={handleAdminInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Last Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="lastName"
                      value={formData.admin_user.lastName}
                      onChange={handleAdminInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email *</label>
                    <input
                      type="email"
                      className="form-control"
                      name="email"
                      value={formData.admin_user.email}
                      onChange={handleAdminInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Phone *</label>
                    <input
                      type="tel"
                      className="form-control"
                      name="phone"
                      value={formData.admin_user.phone}
                      onChange={handleAdminInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Password *</label>
                    <input
                      type="password"
                      className="form-control"
                      name="password"
                      value={formData.admin_user.password}
                      onChange={handleAdminInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Address</label>
                    <input
                      type="text"
                      className="form-control"
                      name="address"
                      value={formData.admin_user.address}
                      onChange={handleAdminInputChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case 2:
        return (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card p-4">
                <h3 className="text-center mb-4">School Settings</h3>
                <div className="row g-3">
                  <div className="col-12">
                    <label className="form-label">School Name *</label>
                    <input
                      type="text"
                      className="form-control"
                      name="schoolName"
                      value={formData.settings.schoolName}
                      onChange={handleSettingsChange}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">School Motto</label>
                    <input
                      type="text"
                      className="form-control"
                      name="schoolMotto"
                      value={formData.settings.schoolMotto}
                      onChange={handleSettingsChange}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">School Description</label>
                    <textarea
                      className="form-control"
                      name="schoolDescription"
                      value={formData.settings.schoolDescription}
                      onChange={handleSettingsChange}
                      rows={3}
                    />
                  </div>
                  <div className="col-12">
                    <label className="form-label">Contact Address</label>
                    <input
                      type="text"
                      className="form-control"
                      name="contactAddress"
                      value={formData.settings.contactAddress}
                      onChange={handleSettingsChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Banner Text</label>
                    <input
                      type="text"
                      className="form-control"
                      name="bannerText"
                      value={formData.settings.bannerText}
                      onChange={handleSettingsChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">SMTP Host</label>
                    <input
                      type="text"
                      className="form-control"
                      name="smtpHost"
                      value={formData.settings.smtpHost}
                      onChange={handleSettingsChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">SMTP Username</label>
                    <input
                      type="email"
                      className="form-control"
                      name="smtpUsername"
                      value={formData.settings.smtpUsername}
                      onChange={handleSettingsChange}
                    />
                  </div>
                  <div className="col-md-6">
                    <label className="form-label">Email Sender Name</label>
                    <input
                      type="text"
                      className="form-control"
                      name="emailSenderName"
                      value={formData.settings.emailSenderName}
                      onChange={handleSettingsChange}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      case 3:
        return (
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="card p-4">
                <h3 className="text-center mb-4">Branches & Review</h3>
                <div className="mb-4">
                  <h5>Branches</h5>
                  {formData.branches.map((branch, index) => (
                    <div key={index} className="row g-2 mb-3">
                      <div className="col-md-5">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Branch Name"
                          value={branch.name}
                          onChange={(e) => handleBranchChange(index, 'name', e.target.value)}
                          required
                        />
                      </div>
                      <div className="col-md-5">
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Code (e.g., MAIN)"
                          value={branch.code}
                          onChange={(e) => handleBranchChange(index, 'code', e.target.value.toUpperCase())}
                          required
                        />
                      </div>
                      <div className="col-md-2">
                        {index === 0 ? (
                          <span className="badge bg-success">Default</span>
                        ) : (
                          <button
                            type="button"
                            className="btn btn-sm btn-danger"
                            onClick={() => removeBranch(index)}
                          >
                            ×
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                  <button
                    type="button"
                    className="btn btn-outline-primary btn-sm mt-2"
                    onClick={addBranch}
                  >
                    + Add Branch
                  </button>
                </div>

                <div className="alert alert-info">
                  <h5>Review Your Data</h5>
                  <p className="mb-1"><strong>Organization:</strong> {formData.organization.name}</p>
                  <p className="mb-1"><strong>Admin:</strong> {formData.admin_user.firstName} {formData.admin_user.lastName}</p>
                  <p className="mb-1"><strong>School:</strong> {formData.settings.schoolName}</p>
                  <p className="mb-0"><strong>Branches:</strong> {formData.branches.length}</p>
                </div>
              </div>
            </div>
          </div>
        )
      default:
        return null
    }
  }

  return (
    <div className="school-setup-page">
      <Header />

      <main className="main">
        {/* Page Title */}
        <div className="page-title light-background">
          <div className="container d-lg-flex justify-content-between align-items-center">
            <h1 className="mb-2 mb-lg-0">SmartEduOps School Setup</h1>
            <nav className="breadcrumbs">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li className="current">School Setup</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Progress Indicator */}
        <section className="section">
          <div className="container">
            <div className="progress mb-4" style={{ height: '8px' }}>
              <div 
                className="progress-bar bg-primary" 
                role="progressbar" 
                style={{ width: `${progress}%` }}
              >
                {Math.round(progress)}%
              </div>
            </div>
            
            <div className="d-flex justify-content-between text-muted small mb-4">
              <span>Step {currentStep + 1} of {totalSteps}</span>
              <span>
                {currentStep === 0 && 'Organization Details'}
                {currentStep === 1 && 'Admin Account'}
                {currentStep === 2 && 'School Settings'}
                {currentStep === 3 && 'Branches & Review'}
              </span>
            </div>
          </div>
        </section>

        {/* Form Content */}
        <section className="section">
          <div className="container">
            {error && (
              <div className="alert alert-danger alert-dismissible fade show mb-4" role="alert">
                <strong>Error:</strong> {error}
                <button type="button" className="btn-close" onClick={() => setError('')}></button>
              </div>
            )}

            {success && (
              <div className="alert alert-success alert-dismissible fade show mb-4" role="alert">
                <strong>Success:</strong> {success}
              </div>
            )}

            <form onSubmit={handleSubmit}>
              {/* Current Step Content */}
              {renderStepContent()}

              {/* Navigation Buttons */}
              <div className="d-flex justify-content-between mt-4">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={prevStep}
                  disabled={currentStep === 0 || loading}
                >
                  Previous
                </button>
                
                {currentStep < totalSteps - 1 ? (
                  <button
                    type="button"
                    className="btn btn-primary"
                    onClick={nextStep}
                    disabled={loading}
                  >
                    Next
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Setting up...
                      </>
                    ) : (
                      'Complete Setup'
                    )}
                  </button>
                )}
              </div>
            </form>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}