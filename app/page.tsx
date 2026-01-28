// app/page.tsx
'use client'

import { useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/HeroSection'
import ProblemSection from '@/components/sections/ProblemSection'
import SolutionSection from '@/components/sections/SolutionSection'
import ModulesSection from '@/components/sections/ModulesSection'
import TractionSection from '@/components/sections/TractionSection'
import TeamSection from '@/components/sections/TeamSection'
import CTASection from '@/components/sections/CTASection'

export default function HomePage() {
  useEffect(() => {
    if (typeof window !== 'undefined') {
      // Initialize AOS animations
      const AOS = require('aos')
      AOS.init({ duration: 800, once: true })
    }
  }, [])

  return (
    <div className="index-page">
      <Header />
      
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <ModulesSection />
        <TractionSection />
        <TeamSection />
        <CTASection />
      </main>
      
      <Footer />
    </div>
  )
}