// app/page.tsx
'use client'

import { useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/Home/HeroSection'
import SystemIntroSection from '@/components/sections/Home/SystemIntroSection'
import ModulesSection from '@/components/sections/Home/ModulesSection'
import StatsSection from '@/components/sections/Home/StatsSection'
import AboutCompanySection from '@/components/sections/Home/AboutCompanySection'
import PricingSection from '@/components/sections/Home/PricingSection'
import CTASection from '@/components/sections/Home/CTASection'

export default function HomePage() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const AOS = require('aos')
      AOS.init({ duration: 800, once: true })
    }
  }, [])

  return (
    <div className="index-page">
      <Header />
      
      <main>
        <HeroSection />
        <SystemIntroSection />
        <ModulesSection />
        <StatsSection />
        <AboutCompanySection />
        <PricingSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  )
}
