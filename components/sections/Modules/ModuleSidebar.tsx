// components/sections/Modules/ModuleSidebar.tsx – Sticky sidebar: module links + contact info (MySchool style)
"use client";

import Link from "next/link";

const MODULE_LINKS = [
  { label: "IT Consulting Planning", href: "/modules/it-consulting-planning" },
  { label: "Managed IT Services", href: "/modules/managed-it-services" },
  { label: "Security & Compliance", href: "/modules/security-compliance" },
  { label: "Data Backup & Recovery", href: "/modules/data-backup-recovery" },
  { label: "Web Development", href: "/modules/hostels" },
] as const;

export default function ModuleSidebar() {
  return (
    <div className="module-sidebar">
      <div className="ct-link1 style1">
        <ul className="ct-link-items">
          {MODULE_LINKS.map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
        </ul>
      </div>
      <div
        className="ct-info-box ct-info-box1 bg-image module-sidebar-contact"
        style={{
          backgroundImage: "url(/assets/myschool/uploads/2021/09/bg-info-box1.jpg)",
        }}
      >
        <div className="ct-infobox-inner">
          <div className="item--subtitle">Contact us now</div>
          <div className="item--title">If need help!</div>
          <div className="item--phone">557-3452-234</div>
          <div className="item--desc">or go to contact form:</div>
          <Link href="/contact" className="ct-info-button">
            Let&apos;s start now
            <i className="bi bi-link-45deg" aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
