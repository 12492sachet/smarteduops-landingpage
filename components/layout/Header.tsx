// components/layout/Header.tsx
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      id="ct-header-elementor"
      className={`ct-header-outer ${scrolled ? "scrolled" : ""}`}
    >
      {/* Top bar – dark blue: Welcome, Call, Email, Portal */}
      <div className="header-top header-top-dark d-none d-lg-block">
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-auto">
              <span className="header-top-welcome">
                <strong>Welcome!</strong>
              </span>
            </div>
            <div className="col-auto d-flex align-items-center gap-0">
              <a
                href="tel:+254708171781"
                className="header-top-link text-decoration-none d-flex align-items-center"
              >
                <i className="bi bi-telephone-fill me-2"></i>
                Call Now: 0799 492 899
              </a>
              <span className="header-top-divider mx-3"></span>
              <a
                href="mailto:support@smarteduops.com"
                className="header-top-link text-decoration-none d-flex align-items-center"
              >
                <i className="bi bi-envelope-fill me-2"></i>
                Email: support@smarteduops.com
              </a>
            </div>
            <div className="col-auto">
              <a
                href="/portal"
                className="header-top-portal d-inline-flex align-items-center text-decoration-none"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span>Portal</span>
                <i className="bi bi-person-lock ms-2"></i>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main header – Logo + Nav left; Get Started (text link) right */}
      <div className="header-main">
        <div className="header-container container">
          <div className="row align-items-center justify-content-between flex-nowrap">
            <div className="header-left d-flex align-items-center flex-shrink-0">
              <Link
                href="/"
                className="logo logo-left d-flex align-items-center me-4"
              >
                <span className="logo-box header-logo-box">
                  <img
                    src="/assets/img/smarteduops-Photoroom.png"
                    alt="SmartEduOps"
                    className="logo-img header-logo-img"
                  />
                </span>
              </Link>
              <nav
                id="navmenu"
                className="navmenu d-none d-lg-flex align-items-center ct-nav-menu"
              >
                <ul>
                  <li>
                    <Link href="/" className="active">
                      <i className="bi bi-house-door me-1 nav-icon nav-icon-home"></i>{" "}
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/#about-us">
                      <i className="bi bi-book me-1 nav-icon"></i> About Us
                    </Link>
                  </li>
                  <li>
                    <Link href="/#modules">
                      <i className="bi bi-folder2-open me-1 nav-icon"></i>{" "}
                      Modules
                    </Link>
                  </li>
                  <li>
                    <Link href="/#portfolio">
                      <i className="bi bi-briefcase me-1 nav-icon"></i>{" "}
                      Portfolio
                    </Link>
                  </li>
                  <li>
                    <Link href="/contact">
                      <i className="bi bi-person-plus me-1 nav-icon"></i>{" "}
                      Contact Us
                    </Link>
                  </li>
                  <li>
                    <a
                      href="https://demo.lads.sc.ke/admin"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <i className="bi bi-box-arrow-up-right me-1 nav-icon"></i>{" "}
                      Admin Demo
                    </a>
                  </li>
                  <li className="ms-6">
                    <Link href="/contact" className="get-started-text-link">
                      Get Started
                    </Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="header-right d-flex align-items-center flex-shrink-0">
              <button
                type="button"
                className="btn btn-link d-lg-none p-0 border-0"
                aria-label="Toggle menu"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                <i
                  className={`bi ${isMenuOpen ? "bi-x-lg" : "bi-list"}`}
                  style={{ fontSize: "1.5rem" }}
                ></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="mobile-menu d-lg-none border-top bg-white shadow-sm">
            <div className="container py-3">
              <ul className="list-unstyled mb-0">
                <li>
                  <Link
                    href="/"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-house-door me-2"></i> Home
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#about-us"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-book me-2"></i> About Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#modules"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-folder2-open me-2"></i> Modules
                  </Link>
                </li>
                <li>
                  <Link
                    href="/#portfolio"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-briefcase me-2"></i> Portfolio
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-person-plus me-2"></i> Contact Us
                  </Link>
                </li>
                <li>
                  <a
                    href="https://demo.lads.sc.ke/admin"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-box-arrow-up-right me-2"></i> Admin Demo
                  </a>
                </li>
                <li>
                  <a
                    href="/portal"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <i className="bi bi-person-lock me-2"></i> Portal
                  </a>
                </li>
                <li>
                  <Link
                    href="/contact"
                    className="get-started-text-link d-block py-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    Get Started
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
