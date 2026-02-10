'use client'

import { useState, useEffect } from 'react'

export default function ScrollTop() {
  const [active, setActive] = useState(false)

  useEffect(() => {
    const onScroll = () => setActive(window.scrollY > 300)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <a
      href="#"
      className={`scroll-top ${active ? 'active' : ''} d-flex align-items-center justify-content-center text-decoration-none`}
      onClick={(e) => {
        e.preventDefault()
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      aria-label="Scroll to top"
    >
      <i className="bi bi-arrow-up"></i>
    </a>
  )
}
