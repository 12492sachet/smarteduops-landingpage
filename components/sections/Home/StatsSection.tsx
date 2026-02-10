// components/sections/Home/StatsSection.tsx – matches myschool.co.ke #portfolio structure
'use client'

import { useEffect, useState } from 'react'

const STATS = [
  { value: 50, suffix: 'k+', label: 'System Users', iconClass: 'flaticon flaticon-team' },
  { value: 80, suffix: '+', label: 'Happy Clients', iconClass: 'flaticon flaticon-expert' },
  { value: 8, suffix: '+', label: 'Modules', iconClass: 'flaticon flaticon-approved' },
  { value: 15, suffix: '+', label: 'Support Team', iconClass: 'flaticon flaticon2-team' },
]

export default function StatsSection() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section
      id="portfolio"
      className="elementor-section elementor-top-section elementor-section-stretched elementor-section-boxed elementor-section-height-default ct-section-portfolio position-relative"
      data-settings='{"stretch_section":"section-stretched","background_background":"classic"}'
    >
      <div className="elementor-background-overlay" aria-hidden />
      <div className="elementor-container elementor-column-gap-default">
        <div className="elementor-column elementor-col-100 elementor-top-column">
          <div className="elementor-widget-wrap elementor-element-populated">
            <section className="elementor-section elementor-inner-section ct-section-counter1 elementor-section-full_width elementor-section-height-default">
              <div className="elementor-container elementor-column-gap-default ct-counter-row">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="elementor-column elementor-col-25 elementor-inner-column ct-counter-col"
                  >
                    <div className="elementor-widget-wrap elementor-element-populated">
                      <div className="elementor-widget-container">
                        <div className="ct-counter ct-counter-layout1 style1">
                          <div className="ct-counter-inner">
                            <div className="ct-counter-meta">
                              <div className="ct-counter-icon">
                                <i aria-hidden className={stat.iconClass} />
                              </div>
                              <div className="ct-counter-number">
                                <span className="ct-counter-number-value">
                                  {mounted ? stat.value : 0}
                                </span>
                                <span className="ct-counter-number-suffix">{stat.suffix}</span>
                              </div>
                            </div>
                            <div className="ct-counter-title">{stat.label}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </div>
    </section>
  )
}
