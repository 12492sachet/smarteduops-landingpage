'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { SidebarData, SidebarItem } from '@/types/sidebar'

interface DelightSidebarProps {
  sidebarData: SidebarData
}

export default function DelightSidebar({ sidebarData }: DelightSidebarProps) {
  const pathname = usePathname()

  const isActive = (item: SidebarItem): boolean => {
    if (item.href && pathname === item.href) return true
    if (item.children) return item.children.some((child) => isActive(child))
    return false
  }

  const renderMenuItem = (item: SidebarItem) => {
    const hasChildren = !!item.children?.length
    return (
      <li key={item.id} className={`menu-item ${isActive(item) ? 'active open' : ''}`}>
        {hasChildren ? (
          <>
            <a href="#" className="menu-link menu-toggle">
              <i className={`menu-icon tf-icons ${item.icon}`} />
              <div>{item.label}</div>
            </a>
            <ul className="menu-sub">{item.children!.map(renderMenuItem)}</ul>
          </>
        ) : (
          <Link href={item.href || '#'} className="menu-link">
            <i className={`menu-icon tf-icons ${item.icon}`} />
            <div>{item.label}</div>
          </Link>
        )}
      </li>
    )
  }

  return (
    <aside id="layout-menu" className="layout-menu menu-vertical menu bg-menu-theme">
      <div className="app-brand demo">
        <Link href="#" className="app-brand-link">
          <span className="app-brand-text demo menu-text fw-bolder ms-2">Portal</span>
        </Link>
        <a href="javascript:void(0);" className="layout-menu-toggle menu-link text-large ms-auto d-block d-xl-none">
          <i className="bx bx-chevron-left bx-sm align-middle" />
        </a>
      </div>
      <ul className="menu-inner py-1">{sidebarData.menu.map(renderMenuItem)}</ul>
    </aside>
  )
}
