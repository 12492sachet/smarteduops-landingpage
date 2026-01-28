// components/layout/Header.tsx
'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className={`header d-flex align-items-center sticky-top ${scrolled ? 'bg-white shadow-sm' : 'bg-transparent'}`}>
      <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-end">
        <Link href="/" className="logo d-flex align-items-center me-auto">
          <h1 className="sitename">SmartEduOps</h1>
        </Link>
        
        <nav id="navmenu" className="navmenu">
          <ul>
            <li><Link href="/" className="active">Home</Link></li>
            <li className="dropdown">
              <a href="#"><span>About</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
              <ul>
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="/admissions">Admissions</Link></li>
                <li><Link href="/academics">Academics</Link></li>
                <li><Link href="/faculty-staff">Faculty & Staff</Link></li>
                <li><Link href="/campus-facilities">Campus & Facilities</Link></li>
              </ul>
            </li>
            <li><Link href="/students-life">Students Life</Link></li>
            <li><Link href="/news">News</Link></li>
            <li><Link href="/events">Events</Link></li>
            <li><Link href="/alumni">Alumni</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
          <i 
            className="mobile-nav-toggle d-xl-none bi bi-list"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          ></i>
        </nav>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="mobile-menu mt-3">
            <ul className="d-flex flex-column">
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About</Link></li>
              <li><Link href="/admissions">Admissions</Link></li>
              <li><Link href="/academics">Academics</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}