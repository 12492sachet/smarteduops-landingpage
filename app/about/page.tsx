"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  image: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email: string;
  };
}

export default function TeamSection() {
  const [team, setTeam] = useState<TeamMember[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      // Initialize AOS animations
      const AOS = require("aos");
      AOS.init({ duration: 800, once: true });
    }
  }, []);

  useEffect(() => {
    fetch("/data/team.json")
      .then((res) => res.json())
      .then((data) => setTeam(data));
  }, []);

  return (
    <>
      <Header />

      {/* Page Title */}
      <div className="page-title light-background">
        <div className="container d-lg-flex justify-content-between align-items-center">
          <h1 className="mb-2 mb-lg-0">About SmartEduOps</h1>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li className="current">About</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* History Section - Our Story */}
      <section id="history" className="history section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div
                className="about-content"
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <h3>Our Story</h3>
                <h2>The Operating System for African Schools</h2>
                <p>
                  In Africa today, most schools still run on fragmented tools,
                  paper registers, WhatsApp messages, and manual reports. This
                  causes lost revenue, weak accountability, poor parent trust,
                  and undetected student dropouts.
                </p>
                <p>
                  SmartEduOps exists to fix this — with one intelligent, unified
                  school platform that powers modern, accountable, and
                  data-driven education.
                </p>

                <div className="timeline">
                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2024</h4>
                      <p>
                        SmartEduOps development begins — building a full-stack
                        School Operations & Intelligence Platform.
                      </p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2025</h4>
                      <p>
                        Platform goes live with first school in Mosocho, Kenya —
                        proving real-world value.
                      </p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2026</h4>
                      <p>
                        Multi-tenant SaaS architecture completed — ready to
                        scale across Africa.
                      </p>
                    </div>
                  </div>

                  <div className="timeline-item">
                    <div className="timeline-dot"></div>
                    <div className="timeline-content">
                      <h4>2027+</h4>
                      <p>
                        Building the digital backbone of African education — one
                        school at a time.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div
                className="about-image"
                data-aos="zoom-in"
                data-aos-delay="300"
              >
                <img
                  src="/assets/img/analytics2.png"
                  alt="SmartEduOps Dashboard"
                  className="img-fluid rounded"
                />

                <div
                  className="mission-vision"
                  data-aos="fade-up"
                  data-aos-delay="400"
                >
                  <div className="mission">
                    <h3>Our Mission</h3>
                    <p>
                      To eliminate financial leakage, attendance fraud, and
                      compliance failures in African schools through a unified
                      digital platform.
                    </p>
                  </div>

                  <div className="vision">
                    <h3>Our Vision</h3>
                    <p>
                      SmartEduOps is not just software. It is the accountability
                      infrastructure for Africa’s education system.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="row mt-5">
            <div className="col-lg-12">
              <div
                className="core-values"
                data-aos="fade-up"
                data-aos-delay="500"
              >
                <h3 className="text-center mb-4">What Makes Us Different</h3>
                <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
                  <div className="col">
                    <div className="value-card">
                      <div className="value-icon">
                        <i className="bi bi-people"></i>
                      </div>
                      <h4>Attendance Intelligence</h4>
                      <p>
                        We convert attendance into early-warning intelligence
                        for dropouts and fraud.
                      </p>
                    </div>
                  </div>

                  <div className="col">
                    <div className="value-card">
                      <div className="value-icon">
                        <i className="bi bi-cash-coin"></i>
                      </div>
                      <h4>IPSAS Compliance</h4>
                      <p>
                        Finance modules built for African regulatory
                        requirements and audit readiness.
                      </p>
                    </div>
                  </div>

                  <div className="col">
                    <div className="value-card">
                      <div className="value-icon">
                        <i className="bi bi-phone"></i>
                      </div>
                      <h4>Parent Transparency</h4>
                      <p>
                        Real-time SMS alerts for attendance, fees, and
                        performance — no more surprises.
                      </p>
                    </div>
                  </div>

                  <div className="col">
                    <div className="value-card">
                      <div className="value-icon">
                        <i className="bi bi-building"></i>
                      </div>
                      <h4>Multi-Branch Ready</h4>
                      <p>
                        Single platform for schools with multiple campuses —
                        unified control, separate branding.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="leadership section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="intro-wrapper">
            <div className="row align-items-center">
              <div
                className="col-lg-6 order-lg-2 mb-5 mb-lg-0"
                data-aos="zoom-in"
                data-aos-delay="200"
              >
                <div className="intro-image">
                  <img
                    src="/assets/img/blog/blog-hero-1.webp"
                    alt="Jalsoft Leadership"
                    className="img-fluid rounded-lg"
                  />
                  <div className="experience-badge">
                    <span className="years">2+ Years</span>
                    <span className="text">Building EdTech for Africa</span>
                  </div>
                </div>
              </div>
              <div
                className="col-lg-6 order-lg-1"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className="intro-content">
                  <span className="subtitle">Jalsoft Technologies</span>
                  <h2 className="title">
                    Visionary Leaders Building Africa's Education Future
                  </h2>
                  <p className="description">
                    We are engineers, educators, and entrepreneurs passionate
                    about transforming African schools through innovative
                    digital solutions.
                  </p>
                  <div className="highlights">
                    <div className="highlight-item">
                      <div className="icon-box">
                        <i className="bi bi-mortarboard-fill"></i>
                      </div>
                      <div className="content">
                        <h4>Education Technology Experts</h4>
                        <p>
                          Deep understanding of African school challenges and
                          opportunities.
                        </p>
                      </div>
                    </div>
                    <div className="highlight-item">
                      <div className="icon-box">
                        <i className="bi bi-graph-up-arrow"></i>
                      </div>
                      <div className="content">
                        <h4>Real Product Builders</h4>
                        <p>
                          We build real systems used by real schools — not just
                          PowerPoint concepts.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="leadership-section" data-aos="fade-up">
            <div className="section-header text-center">
              <span className="subtitle">Our Team</span>
              <h2 className="title">Meet the Founders</h2>
              <p className="description">
                The visionary leaders behind SmartEduOps and Jalsoft
                Technologies.
              </p>
            </div>

            <div className="row g-4">
              {team.map((member) => (
                <div
                  className="col-xl-6 col-lg-6 col-md-6"
                  data-aos="fade-up"
                  data-aos-delay="100"
                >
                  <div className="team-card">
                    <div className="card-inner">
                      <div className="card-front">
                        <div className="member-image">
                          {/* Avatar with initials fallback */}
                          {member.image ? (
                            <img
                              src={member.image}
                              alt={member.name}
                              className="img-fluid"
                            />
                          ) : (
                            <div className="bg-primary text-white mx-auto mb-3 d-flex align-items-center justify-content-center">
                              {member.name
                                .split(" ")
                                .slice(0, 2)
                                .map((n) => n[0])
                                .join("")}
                            </div>
                          )}
                        </div>
                        <div className="member-info">
                          <h4>{member.name}</h4>
                          <p>{member.role}</p>
                        </div>
                      </div>
                      <div className="card-back">
                        <h4>{member.name}</h4>
                        <p className="position">{member.role}</p>
                        <p className="bio">{member.bio}</p>
                        <div className="social-links">
                          <a href={member.social.linkedin}>
                            <i className="bi bi-linkedin"></i>
                          </a>
                          <a href={member.social.twitter}>
                            <i className="bi bi-twitter-x"></i>
                          </a>
                          <a href={member.social.email}>
                            <i className="bi bi-envelope"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}
