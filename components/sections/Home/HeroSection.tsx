// components/sections/Home/HeroSection.tsx – myschool-style slider (sr7-slide structure): bg image, text-gradient tagline, CTA with flaticon-right-arrow
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

const SLIDES = [
  {
    bg: "/assets/myschool/uploads/2024/12/Myschool-Slider-Banners.jpg",
    tagline: "We make it happen ~",
    titleLine1: "Easily Manage your",
    titleLine2: "institution data here.",
    desc: "Enjoy enhanced academics, accounting, students, staff among other modules in SmartEduOps.",
    cta: "Get Started",
    ctaHref: "/contact",
  },
  {
    bg: "/assets/myschool/uploads/2024/12/Myschool-Slider-Banners1.jpg",
    tagline: "Choose The Best ~",
    titleLine1: "Go Digital. Choose",
    titleLine2: "SmartEduOps!",
    desc: "Streamline your institution needs with one of the most affordable systems in Kenya.",
    cta: "Get A Quote",
    ctaHref: "/#pricing",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setCurrent((c) => (c + 1) % SLIDES.length), 6000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="hero" className="hero hero-full hero-slider">
      {SLIDES.map((slide, i) => (
        <div
          key={i}
          className={`hero-slide ${i === current ? "active" : ""}`}
          data-key={i}
          aria-hidden={i !== current}
        >
          <div
            className="hero-slide-bg"
            style={{ backgroundImage: `url(${slide.bg})` }}
            aria-hidden
          />
          <div className="hero-full-overlay" aria-hidden />
          <div className="hero-full-inner">
            <div className="container">
              <div className="hero-full-content">
                <span className="hero-pill">{slide.tagline}</span>
                <h1 className="hero-full-title">
                  {slide.titleLine1}
                  <br />
                  {slide.titleLine2}
                </h1>
                <p className="hero-full-desc">{slide.desc}</p>
                <Link href={slide.ctaHref} className="btn btn-hero-cta-full">
                  {slide.cta} <i className="flaticon flaticon-right-arrow space-left" aria-hidden />
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <button
        type="button"
        className="hero-slider-arrow hero-slider-prev"
        aria-label="Previous slide"
        onClick={() => setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length)}
      >
        <i className="bi bi-chevron-left" aria-hidden />
      </button>
      <button
        type="button"
        className="hero-slider-arrow hero-slider-next"
        aria-label="Next slide"
        onClick={() => setCurrent((c) => (c + 1) % SLIDES.length)}
      >
        <i className="bi bi-chevron-right" aria-hidden />
      </button>

    </section>
  );
}
