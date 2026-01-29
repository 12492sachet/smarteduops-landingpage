// app/page.tsx
'use client'

import { useEffect } from 'react'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HeroSection from '@/components/sections/Home/HeroSection'
import ProblemSection from '@/components/sections/Home/ProblemSection'
import SolutionSection from '@/components/sections/Home/SolutionSection'
import ModulesSection from '@/components/sections/Home/ModulesSection'
import TractionSection from '@/components/sections/Home/TractionSection'
import TeamSection from '@/components/sections/Home/TeamSection'
import CTASection from '@/components/sections/Home/CTASection'
import TestimonialsSection from '@/components/sections/Home/TestimonialsSection'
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
        <TestimonialsSection />
      </main>
      
      <Footer />
    </div>
  )
}