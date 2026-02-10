// components/sections/Home/AboutCompanySection.tsx – matches reference: heading, tabs, pill CTA
'use client'

import Link from 'next/link'
import { useState } from 'react'

export default function AboutCompanySection() {
  const [activeTab, setActiveTab] = useState<'mission' | 'vision' | 'values'>('mission')
  const tabs = [
    { id: 'mission' as const, label: 'Mission', content: 'To help organizations and businesses thrive by availing innovation in technology to them.' },
    { id: 'vision' as const, label: 'Vision', content: 'To be the leading innovation technology company and IT Service Provider in East Africa.' },
    { id: 'values' as const, label: 'Core Values', content: 'Integrity, Innovation, Teamwork, Honesty, Customer Oriented Impact and Compassion' },
  ]

  return (
    <section id="about-us" className="about-company section py-5">
      <div className="container" data-aos="fade-up">
        <div className="row align-items-center g-5">
          <div className="col-lg-6">
            <p className="about-company__badge mb-2">About us ~</p>
            <h2 className="about-company__heading mb-3">
              <span className="about-company__heading-dark">Built by Techinn</span>
              <br />
              <span className="about-company__heading-green">Solutions</span>
            </h2>
            <p className="about-company__intro mb-4">
              Techinn Solutions is among the fast growing IT service providing and{' '}
              <a href="https://techinn.co.ke" target="_blank" rel="noopener noreferrer" className="about-company__highlight">
                software company
              </a>{' '}
              that help organizations thrive by adapting innovation in technology.
            </p>
            <div className="about-company__tabs mb-4">
              <div className="about-company__tab-list">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`about-company__tab ${activeTab === tab.id ? 'about-company__tab--active' : ''}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
              <div className="about-company__tab-panels">
                {tabs.map((tab) => (
                  <div
                    key={tab.id}
                    className="about-company__tab-panel"
                    role="tabpanel"
                    hidden={activeTab !== tab.id}
                  >
                    <p className="about-company__tab-content">{tab.content}</p>
                  </div>
                ))}
              </div>
            </div>
            <Link
              href="https://techinn.co.ke/"
              target="_blank"
              rel="noopener noreferrer"
              className="about-company__cta"
            >
              Visit Our Website
            </Link>
          </div>
          <div className="col-lg-6">
            <div className="about-company__banner">
              <div className="about-company__banner-img-wrap">
                <div className="about-company__banner-img-inner">
                  <img
                    src="/assets/myschool/uploads/2024/12/myschool-techinn.jpg"
                    alt="Techinn Solutions"
                    width={600}
                    height={530}
                  />
                </div>
                <div className="about-company__banner-arc" aria-hidden />
              </div>
              <div className="about-company__banner-stat">
                <div className="about-company__banner-stat-dots" aria-hidden />
                <div className="about-company__banner-stat-num">15</div>
                <div className="about-company__banner-stat-label">Support Members</div>
              </div>
              <div className="about-company__banner-card">
                <div className="about-company__banner-card-icon">
                  <i className="fas fa-award" aria-hidden />
                </div>
                <div className="about-company__banner-card-text">
                  <h5 className="about-company__banner-card-title">Leading IT Company</h5>
                  <p className="about-company__banner-card-desc">
                    We are adapting fast in the market through our team of experts in Tech Innovation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
