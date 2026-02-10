// components/sections/Home/ModulesSection.tsx – System Modules (exact MySchool card style + carousel)
"use client";

import Link from "next/link";
import { useState } from "react";

const MODULES = [
  { title: "Academics Module", desc: "Easily manage classes, subjects, timetables, notices, events, homeworks and study materials among others." },
  { title: "Student Management", desc: "Keep records of all students and easily admit, promote, transfer, notify, issue school IDs Cards and Certificates." },
  { title: "Accounting Module", desc: "Manage Income and expenses as you monitor fee payments through fee invoices and other school payments." },
  { title: "Exams Management", desc: "Generate exam, exams cards, exam timetable and exam results for all learners and academic reports." },
  { title: "Staff Module", desc: "Allocate your staff with duties in this system and as well monitor their perfomance, attendance and payments." },
  { title: "Library Module", desc: "Keep records of all the library books in your school, issue library cards and monitor books issuing to learners." },
  { title: "Hostels Management", desc: "Manage all the Hostels and hostel rooms and easily allocate learners to the specific rooms in the specific hostels." },
  { title: "Activities Module", desc: "Add new school activities and notify all respective parties by creating schedules and fees for those activities." },
  { title: "Transport Module", desc: "Manage and keep records of school vehicles, add routes and allocate drivers, learners and staff who use them. " },
];

const CARDS_PER_PAGE = 3;

export default function ModulesSection() {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(MODULES.length / CARDS_PER_PAGE);
  const visibleModules = MODULES.slice(page * CARDS_PER_PAGE, page * CARDS_PER_PAGE + CARDS_PER_PAGE);

  return (
    <section id="modules" className="modules section system-modules-section">
      <div className="container position-relative">
        <div className="system-modules-pattern" aria-hidden />
        <div className="text-center mb-5">
          <span className="system-modules-pill">~ System Modules ~</span>
          <h2 className="system-modules-title mt-3 mb-0">
            We are dedicated to save you{" "}
            <span className="system-modules-highlight">Time</span> and{" "}
            <span className="system-modules-highlight">Money</span>.
          </h2>
        </div>

        <div className="row g-4 justify-content-center">
          {visibleModules.map((mod, i) => (
            <div className="col-lg-4 col-md-6" key={mod.title}>
              <div className="system-module-card h-100">
                <span className="system-module-card__circle" aria-hidden />
                <div className="system-module-card__icon">
                  <i className="fas fa-user-graduate" aria-hidden />
                </div>
                <h3 className="system-module-card__title">{mod.title}</h3>
                <p className="system-module-card__desc">{mod.desc}</p>
                <div className="system-module-card__cta">
                  <Link href={mod.title === "Hostels Management" ? "/modules/hostels" : "/contact"} className="system-module-card__btn">Learn More</Link>
                  <span className="system-module-card__line" aria-hidden />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="system-modules-dots d-flex justify-content-center gap-2 mt-4">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              type="button"
              className={`system-modules-dot ${i === page ? "active" : ""}`}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setPage(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
