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
    <header className={`header d-flex align-items-center sticky-top ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-container container-fluid container-xl position-relative d-flex align-items-center justify-content-end">
        <Link href="/" className="logo d-flex align-items-center me-auto">
          <img src="/assets/img/smarteduops-logo.png" alt="SmartEduOps - School Management Systems" className="logo-img" />
        </Link>
        
        <nav id="navmenu" className="navmenu">
          <ul>
            <li><Link href="/" className="active">Home</Link></li>
            <li className="dropdown">
              <a href="#"><span>About</span> <i className="bi bi-chevron-down toggle-dropdown"></i></a>
              <ul>
                <li><Link href="/about">About Us</Link></li>
              </ul>
            </li>
            <li><Link href="/contact">Contact Us</Link></li>
            <li><Link href="/onboard">Get Started</Link></li>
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
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/contact">Contact Us</Link></li>
              <li><Link href="/onboard">Get Started</Link></li>
            </ul>
          </div>
        )}
      </div>
    </header>
  )
}