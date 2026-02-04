'use client'

import { useEffect } from 'react'

export default function DelightVendorInit() {
  useEffect(() => {
    if (typeof window === 'undefined') return
    ;(async () => {
      await import('bootstrap')
      const AOS = (await import('aos')).default
      AOS.init({ once: true, duration: 800, easing: 'ease-in-out' })
      const GLightbox = (await import('glightbox')).default
      GLightbox({ selector: '.glightbox' })
      const SwiperModule = await import('swiper')
      const Modules = await import('swiper/modules')
      new SwiperModule.Swiper('.swiper', {
        modules: [Modules.Navigation, Modules.Pagination],
        loop: true,
        pagination: { el: '.swiper-pagination', clickable: true },
        navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
      })
    })()
  }, [])
  return null
}
