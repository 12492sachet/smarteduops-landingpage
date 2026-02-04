'use client'

import Link from 'next/link'
import type { HeaderData } from '@/types/sneatHeader'

interface DelightHeaderProps {
  headerData: HeaderData
  /** Base path for this portal e.g. /portal/teachers */
  portalBase: string
}

export default function DelightHeader({ headerData, portalBase }: DelightHeaderProps) {
  return (
    <nav
      className="layout-navbar navbar navbar-expand-xl navbar-detached align-items-center bg-navbar-theme"
      id="layout-navbar"
    >
      <div className="layout-menu-toggle navbar-nav align-items-xl-center me-3 me-xl-0 d-xl-none">
        <a className="nav-item nav-link px-0 me-xl-4" href="#">
          <i className="bx bx-menu bx-sm" />
        </a>
      </div>
      <div className="navbar-nav-right d-flex align-items-center" id="navbar-collapse">
        <ul className="navbar-nav flex-row align-items-center ms-auto">
          <li className="nav-item navbar-dropdown dropdown-user dropdown">
            <a className="nav-link dropdown-toggle hide-arrow" href="#" data-bs-toggle="dropdown">
              <div className={`avatar avatar-${headerData.user.status}`}>
                <img
                  src={headerData.user.avatar}
                  alt={headerData.user.name}
                  className="w-px-40 h-auto rounded-circle"
                />
              </div>
            </a>
            <ul className="dropdown-menu dropdown-menu-end">
              <li>
                <a className="dropdown-item" href="#">
                  <div className="d-flex">
                    <div className="flex-shrink-0 me-3">
                      <div className={`avatar avatar-${headerData.user.status}`}>
                        <img
                          src={headerData.user.avatar}
                          alt={headerData.user.name}
                          className="w-px-40 h-auto rounded-circle"
                        />
                      </div>
                    </div>
                    <div className="flex-grow-1">
                      <span className="fw-semibold d-block">{headerData.user.name}</span>
                      <small className="text-muted">{headerData.user.role}</small>
                    </div>
                  </div>
                </a>
              </li>
              <li><div className="dropdown-divider" /></li>
              <li>
                <Link className="dropdown-item" href={`${portalBase}/dashboard/profile`}>
                  <i className="bx bx-user me-2" />
                  <span className="align-middle">My Profile</span>
                </Link>
              </li>
              <li>
                <div className="dropdown-divider" />
              </li>
              <li>
                <Link className="dropdown-item" href="/portal/logout">
                  <i className="bx bx-power-off me-2" />
                  <span className="align-middle">Log Out</span>
                </Link>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </nav>
  )
}
