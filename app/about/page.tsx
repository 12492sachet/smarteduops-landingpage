"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const TABS = [
  {
    id: "mission",
    label: "Mission",
    content:
      "To eliminate financial leakage, attendance fraud, and compliance failures in African schools through a unified digital platform.",
  },
  {
    id: "vision",
    label: "Vision",
    content:
      "To be the leading school operations and intelligence platform in East Africa — the accountability infrastructure for Africa's education system.",
  },
  {
    id: "values",
    label: "Core Values",
    content:
      "Accountability, innovation, and impact. We build real systems for real schools — transparent finances, real-time attendance, and parent trust through technology.",
  },
] as const;

export default function AboutPage() {
  const [activeTab, setActiveTab] = useState<typeof TABS[number]["id"]>("vision");

  return (
    <>
      <Header />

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

      <section className="about-us-section section">
        <div className="container">
          <div className="row align-items-center g-5">
            {/* Left: Text content */}
            <div className="col-lg-6">
              <span className="about-us-pill">About us ~</span>
              <h2 className="about-us-title mt-3 mb-3">
                Built by <span className="about-us-title-accent">SmartEduOps</span>
              </h2>
              <p className="about-us-intro mb-4">
                SmartEduOps is among the fast growing{" "}
                <span className="about-us-intro-highlight">school management platform</span> that
                helps schools thrive by adapting innovation in education technology.
              </p>

              <div className="about-us-tabs mb-4">
                {TABS.map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    className={`about-us-tab ${activeTab === tab.id ? "active" : ""}`}
                    onClick={() => setActiveTab(tab.id)}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="about-us-tab-content mb-4">
                {TABS.find((t) => t.id === activeTab)?.content}
              </div>

              <Link
                href="/contact"
                className="about-us-cta-btn"
              >
                Visit Our Website
              </Link>
            </div>

            {/* Right: Visual with ring, image, overlay cards */}
            <div className="col-lg-6">
              <div className="about-us-visual">
                <div className="about-us-ring" aria-hidden />
                <div className="about-us-visual-icon about-us-visual-icon--top" aria-hidden>
                  <i className="bi bi-cpu" />
                </div>
                <div className="about-us-image-wrap">
                  <Image
                    src="/assets/myschool/uploads/2024/12/myschool-techinn.jpg"
                    alt="SmartEduOps — Education technology"
                    width={600}
                    height={700}
                    className="about-us-image"
                  />
                </div>
                <div className="about-us-overlay about-us-overlay--stats">
                  <span className="about-us-overlay__number">15</span>
                  <span className="about-us-overlay__label">Support Members</span>
                  <div className="about-us-overlay__dots" aria-hidden>
                    <span /><span /><span />
                  </div>
                </div>
                <div className="about-us-overlay about-us-overlay--card">
                  <div className="about-us-overlay__icon">
                    <i className="bi bi-award" />
                  </div>
                  <div>
                    <h4 className="about-us-overlay__card-title">Leading IT Company</h4>
                    <p className="about-us-overlay__card-desc">
                      We are adapting fast in the market through our team of experts in Tech Innovation.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
