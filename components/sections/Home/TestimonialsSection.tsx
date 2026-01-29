'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'

// Types
interface Testimonial {
  id: number
  name: string
  role: string
  school: string
  content: string
  avatar: string
}

export default function TestimonialsSection() {
  const swiperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Dynamically load Swiper only on client
    const initSwiper = async () => {
      if (typeof window !== 'undefined') {
        const Swiper = (await import('swiper')).Swiper
        const { Navigation, Autoplay } = await import('swiper/modules')

        new Swiper(swiperRef.current!, {
          loop: true,
          speed: 600,
          autoplay: {
            delay: 4000,
            disableOnInteraction: false,
          },
          slidesPerView: 1,
          spaceBetween: 30,
          navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
          },
          breakpoints: {
            768: { slidesPerView: 2 },
            1200: { slidesPerView: 3 }
          },
          modules: [Navigation, Autoplay]
        })
      }
    }

    initSwiper()
  }, [])

  // Realistic SmartEduOps testimonials
  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Headteacher Wanjiku",
      role: "School Administrator",
      school: "Bright Future Academy, Mosocho",
      content: "SmartEduOps has transformed our operations. We've reduced fee leakage by 40% and caught 3 potential dropouts early through the attendance intelligence alerts.",
      avatar: "/assets/img/person/person-f-12.webp"
    },
    {
      id: 2,
      name: "Mr. Ochieng",
      role: "Finance Manager",
      school: "St. Mary's Secondary, Kisii",
      content: "Finally! An IPSAS-compliant system that actually works for Kenyan schools. Our audit process went from 3 weeks to 3 days.",
      avatar: "/assets/img/person/person-m-10.webp"
    },
    {
      id: 3,
      name: "Mrs. Atieno",
      role: "Class Teacher",
      school: "Green Valley Primary, Nairobi",
      content: "The SMS alerts to parents have improved parent engagement dramatically. Attendance has increased by 15% since we started using the platform.",
      avatar: "/assets/img/person/person-f-14.webp"
    },
    {
      id: 4,
      name: "Principal Mwangi",
      role: "School Principal",
      school: "Heritage Academy, Nakuru",
      content: "Managing three campuses was chaotic until SmartEduOps. Now we have unified control with separate branding for each branch.",
      avatar: "/assets/img/person/person-m-3.webp"
    },
    {
      id: 5,
      name: "BoM Chairperson",
      role: "Board of Management",
      school: "Kisumu County School",
      content: "The digital BoM module streamlined our expenditure approvals. What used to take weeks now happens in hours with full audit trails.",
      avatar: "/assets/img/person/person-m-8.webp"
    }
  ]

  return (
    <section id="testimonials" className="testimonials section">
      {/* Section Title */}
      <div className="container section-title" data-aos="fade-up">
        <h2>Trusted by African Schools</h2>
        <p>Real impact from real educators using SmartEduOps daily</p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="testimonial-slider swiper" ref={swiperRef}>
          <div className="swiper-wrapper">
            {testimonials.map((testimonial) => (
              <div className="swiper-slide" key={testimonial.id}>
                <div 
                  className="testimonial-item" 
                  data-aos="zoom-in" 
                  data-aos-delay={`${200 + testimonial.id * 100}`}
                >
                  <div className="testimonial-header">
                    <Image
                      src={testimonial.avatar || "/assets/img/person/person-f-12.webp"}
                      alt={`${testimonial.name} - ${testimonial.school}`}
                      width={60}
                      height={60}
                      className="img-fluid rounded-circle"
                      loading="lazy"
                    />
                    <div className="rating">
                      {[...Array(5)].map((_, i) => (
                        <i key={i} className="bi bi-star-fill text-warning"></i>
                      ))}
                    </div>
                  </div>
                  <div className="testimonial-body">
                    <p className="fst-italic">"{testimonial.content}"</p>
                  </div>
                  <div className="testimonial-footer">
                    <h5>{testimonial.name}</h5>
                    <span>{testimonial.role} • {testimonial.school}</span>
                    <div className="quote-icon">
                      <i className="bi bi-chat-quote-fill text-primary"></i>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="swiper-navigation">
            <div className="swiper-button-prev"></div>
            <div className="swiper-button-next"></div>
          </div>
        </div>
      </div>
    </section>
  )
}