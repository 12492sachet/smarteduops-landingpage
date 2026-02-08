// app/contact/page.tsx
'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import { contactApi } from '@/lib/api'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: '',
    message: ''
  })
  const [loading, setLoading] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Initialize AOS animations
      const AOS = require('aos')
      AOS.init({ duration: 800, once: true })
    }
  }, [])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setErrorMessage('')
    setSuccessMessage('')

    const response = await contactApi.sendMessage(formData)
    if (response.success) {
      setSuccessMessage('Your message has been sent. Thank you!')
      setFormData({
        name: '',
        email: '',
        inquiryType: '',
        message: ''
      })
      // Clear success message after 5 seconds
      setTimeout(() => setSuccessMessage(''), 5000)
    } else {
      setErrorMessage(response.message || 'Failed to send message')
    }
    setLoading(false)
  }

  return (
    <div className="contact-page">
      <Header />

      <main className="main">
        {/* Page Title */}
        <div className="page-title light-background">
          <div className="container d-lg-flex justify-content-between align-items-center">
            <h1 className="mb-2 mb-lg-0">Contact Us</h1>
            <nav className="breadcrumbs">
              <ol>
                <li><Link href="/">Home</Link></li>
                <li className="current">Contact</li>
              </ol>
            </nav>
          </div>
        </div>

        {/* Contact Section */}
        <section id="contact" className="contact section">
          <div className="container" data-aos="fade-up" data-aos-delay="100">
            <div className="contact-main-wrapper">
              
              {/* Map - Kenya Focused */}
              <div className="map-wrapper">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.570894685109!2d36.817223!3d-1.286389!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1172d84d49a7%3A0xf3e5c8b9a5e5e5e5!2sNairobi%2C%20Kenya!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                  width="100%" 
                  height="100%" 
                  style={{ border: '0' }} 
                  allowFullScreen 
                  loading="lazy"
                ></iframe>
              </div>

              <div className="contact-content">
                {/* Contact Cards */}
                <div className="contact-cards-container" data-aos="fade-up" data-aos-delay="300">
                  <div className="contact-card">
                    <div className="icon-box">
                      <i className="bi bi-geo-alt"></i>
                    </div>
                    <div className="contact-text">
                      <h4>Headquarters</h4>
                      <p>Nairobi, Kenya</p>
                    </div>
                  </div>

                  <div className="contact-card">
                    <div className="icon-box">
                      <i className="bi bi-envelope"></i>
                    </div>
                    <div className="contact-text">
                      <h4>Email</h4>
                      <p>info@jalsoft.com</p>
                    </div>
                  </div>

                  <div className="contact-card">
                    <div className="icon-box">
                      <i className="bi bi-telephone"></i>
                    </div>
                    <div className="contact-text">
                      <h4>Call / WhatsApp</h4>
                      <p>+254 799 311 413</p>
                    </div>
                  </div>

                  <div className="contact-card">
                    <div className="icon-box">
                      <i className="bi bi-laptop"></i>
                    </div>
                    <div className="contact-text">
                      <h4>Live Platform</h4>
                      <p><a href="https://smarteduops.com" target="_blank" rel="noopener noreferrer">smarteduops.com</a></p>
                    </div>
                  </div>
                </div>

                {/* Contact Form */}
                <div className="contact-form-container" data-aos="fade-up" data-aos-delay="400">
                  <h3>Get in Touch</h3>
                  <p>Whether you're a school looking to modernize operations or an investor interested in transforming African education — we'd love to hear from you.</p>

                  <form onSubmit={handleSubmit} className="php-email-form">
                    <div className="row">
                      <div className="col-md-6 form-group">
                        <input 
                          type="text" 
                          name="name" 
                          className="form-control" 
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                      <div className="col-md-6 form-group mt-3 mt-md-0">
                        <input 
                          type="email" 
                          className="form-control" 
                          name="email"
                          placeholder="Your Email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required 
                        />
                      </div>
                    </div>
                    
                    <div className="form-group mt-3">
                      <select 
                        name="inquiryType" 
                        className="form-control"
                        value={formData.inquiryType}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select Inquiry Type</option>
                        <option value="school_demo">Request School Demo</option>
                        <option value="investor_deck">Investor Pitch Deck</option>
                        <option value="partnership">Partnership Opportunity</option>
                        <option value="support">Technical Support</option>
                        <option value="general">General Inquiry</option>
                      </select>
                    </div>
                    
                    <div className="form-group mt-3">
                      <textarea 
                        className="form-control" 
                        name="message" 
                        rows={5} 
                        placeholder="Tell us about your school, investment interest, or partnership idea..."
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                      ></textarea>
                    </div>

                    <div className="my-3">
                      {loading && <div className="alert alert-info">Sending message...</div>}
                      {errorMessage && <div className="alert alert-danger">{errorMessage}</div>}
                      {successMessage && <div className="alert alert-success">{successMessage}</div>}
                    </div>

                    <div className="form-submit">
                      <button type="submit" className="btn btn-primary" disabled={loading}>
                        {loading ? 'Sending...' : 'Send Message'}
                      </button>
                      <div className="social-links ms-3">
                        <a href="https://twitter.com/jalsoft" target="_blank" rel="noopener noreferrer">
                          <i className="bi bi-twitter-x"></i>
                        </a>
                        <a href="https://linkedin.com/company/jalsoft" target="_blank" rel="noopener noreferrer">
                          <i className="bi bi-linkedin"></i>
                        </a>
                      </div>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}