'use client'

import { useState, useMemo, useEffect, ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X, Settings, LogOut } from 'lucide-react'
import type { SidebarItem } from '@/types'

export type PortalRole = 'parents' | 'teachers' | 'students' | 'school'

interface PortalLayoutProps {
  children: ReactNode
  menuItems: SidebarItem[]
  portalTitle: string
  role: PortalRole
}

function collectHrefs(items: SidebarItem[]): string[] {
  const hrefs: string[] = []
  for (const item of items) {
    if (item.href) hrefs.push(item.href)
    if (item.children) hrefs.push(...collectHrefs(item.children))
  }
  return hrefs
}

function findLabelForPath(items: SidebarItem[], path: string): string | null {
  for (const item of items) {
    if (item.href && (path === item.href || path.startsWith(item.href + '/'))) return item.label
    if (item.children) {
      const found = findLabelForPath(item.children, path)
      if (found) return found
    }
  }
  return null
}

function parentIdsContainingPath(items: SidebarItem[], path: string): string[] {
  const result: string[] = []
  for (const item of items) {
    if (!item.children) continue
    const childActive = item.children.some(
      (c) => c.href && (path === c.href || path.startsWith(c.href + '/'))
    )
    const descendantActive = item.children.some(
      (c) => c.children && parentIdsContainingPath(c.children, path).length > 0
    )
    if (childActive || descendantActive) result.push(item.id)
  }
  return result
}

export default function PortalLayout({ children, menuItems, portalTitle, role }: PortalLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const allHrefs = collectHrefs(menuItems)
  const initialExpanded = useMemo(
    () => new Set(pathname ? parentIdsContainingPath(menuItems, pathname) : []),
    [menuItems, pathname]
  )
  const [expandedIds, setExpandedIds] = useState<Set<string>>(initialExpanded)
  useEffect(() => {
    if (pathname) setExpandedIds(new Set(parentIdsContainingPath(menuItems, pathname)))
  }, [pathname, menuItems])

  const getIsActive = (href: string) => {
    if (!pathname || !href) return false
    if (pathname === href) return true
    if (href !== `/${pathname.split('/').slice(1, 4).join('/')}` && pathname.startsWith(href + '/')) {
      const longer = allHrefs.filter((h) => h !== href && h.startsWith(href + '/'))
      const best = longer.sort((a, b) => b.length - a.length)[0]
      return best ? pathname.startsWith(best) : pathname.startsWith(href + '/')
    }
    return false
  }

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const navItemStyle = (isActive: boolean, sidebarOpen: boolean) => ({
    textDecoration: 'none' as const,
    color: isActive ? 'var(--contrast-color)' : 'var(--default-color)',
    backgroundColor: isActive ? 'rgba(4, 65, 95, 0.15)' : 'transparent',
    borderLeft: isActive ? '4px solid #04415f' : 'none',
    paddingLeft: isActive ? (sidebarOpen ? '28px' : '24px') : '32px',
    transition: 'all 0.2s ease',
    position: 'relative' as const,
  })

  const renderItem = (item: SidebarItem, depth = 0) => {
    const hasChildren = item.children && item.children.length > 0
    const isExpanded = expandedIds.has(item.id)
    const childHrefs = hasChildren ? item.children!.flatMap((c) => (c.href ? [c.href] : [])).concat(item.children!.flatMap((c) => (c.children || []).flatMap((ch) => (ch.href ? [ch.href] : [])))) : []
    const isActive = item.href ? getIsActive(item.href) : childHrefs.some((h) => pathname === h || pathname.startsWith(h + '/'))

    if (hasChildren) {
      return (
        <div key={item.id} className="mb-2">
          <button
            type="button"
            className="admin-nav-item d-flex align-items-center w-100 mb-0 p-3 rounded border-0 text-start"
            style={{
              ...navItemStyle(isActive, sidebarOpen),
              cursor: 'pointer',
              paddingRight: '12px',
            }}
            onClick={() => toggleExpand(item.id)}
          >
            <i className={`${item.icon} me-3`} style={{ minWidth: '20px', fontSize: '1.1rem' }} />
            {sidebarOpen && (
              <>
                <span className="flex-grow-1">{item.label}</span>
                <i className={`bi bi-chevron-${isExpanded ? 'down' : 'right'}`} style={{ fontSize: '0.75rem' }} />
              </>
            )}
          </button>
          {sidebarOpen && isExpanded && (
            <div className="ms-4 mt-1">
              {item.children!.map((child) => renderItem(child, depth + 1))}
            </div>
          )}
        </div>
      )
    }

    if (!item.href) return null

    const linkActive = getIsActive(item.href)
    return (
      <Link
        key={item.id}
        href={item.href}
        className={`admin-nav-item d-flex align-items-center mb-2 p-3 rounded ${linkActive ? 'active' : ''}`}
        style={navItemStyle(linkActive, sidebarOpen)}
        onMouseEnter={(e) => {
          if (!linkActive) e.currentTarget.style.backgroundColor = 'rgba(4, 65, 95, 0.08)'
        }}
        onMouseLeave={(e) => {
          if (!linkActive) e.currentTarget.style.backgroundColor = 'transparent'
        }}
      >
        <i className={`${item.icon} me-3`} style={{ minWidth: '20px', fontSize: '1.1rem' }} />
        {sidebarOpen && <span>{item.label}</span>}
      </Link>
    )
  }

  const activeLabel = (pathname && findLabelForPath(menuItems, pathname)) || 'Dashboard'

  return (
    <div className="admin-layout d-flex" style={{ minHeight: '100vh' }}>
      <aside
        className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`}
        style={{
          width: sidebarOpen ? '280px' : '80px',
          backgroundColor: 'var(--surface-color)',
          borderRight: '1px solid #e0e0e0',
          transition: 'width 0.3s ease',
          position: 'fixed',
          height: '100vh',
          left: 0,
          top: 0,
          zIndex: 1000,
          overflowY: 'auto',
          overflowX: 'hidden',
          paddingTop: '70px',
        }}
      >
        <div className="sidebar-content p-3">
          <div className="d-flex justify-content-between align-items-center mb-4">
            {sidebarOpen && (
              <h5 className="mb-0 fw-bold" style={{ color: 'var(--heading-color)' }}>
                {portalTitle}
              </h5>
            )}
            <button
              className="btn btn-link p-0"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ color: 'var(--accent-color)' }}
              type="button"
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="admin-nav">{menuItems.map((item) => renderItem(item))}</nav>
        </div>
      </aside>

      <div
        className="admin-main-content flex-grow-1"
        style={{
          marginLeft: sidebarOpen ? '280px' : '80px',
          transition: 'margin-left 0.3s ease',
          backgroundColor: 'var(--background-color)',
          minHeight: '100vh',
        }}
      >
        <header
          className="admin-topbar d-flex align-items-center justify-content-between p-3"
          style={{
            backgroundColor: 'var(--surface-color)',
            borderBottom: '1px solid #e0e0e0',
            position: 'sticky',
            top: 0,
            zIndex: 999,
            height: '70px',
          }}
        >
          <div className="d-flex align-items-center">
            <button
              className="btn btn-link d-lg-none me-3"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ color: 'var(--accent-color)' }}
              type="button"
            >
              <Menu size={24} />
            </button>
            <h4 className="mb-0" style={{ color: 'var(--heading-color)' }}>
              {activeLabel}
            </h4>
          </div>

          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-link" style={{ color: 'var(--accent-color)' }} type="button">
              <Settings size={20} />
            </button>
            <button className="btn btn-link" style={{ color: 'var(--accent-color)' }} type="button">
              <LogOut size={20} />
            </button>
          </div>
        </header>

        <main className="p-4" style={{ minHeight: 'calc(100vh - 70px)' }}>
          {children}
        </main>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .admin-sidebar {
            transform: ${sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'};
            width: 280px !important;
            box-shadow: ${sidebarOpen ? '0 0 15px rgba(0,0,0,0.15)' : 'none'};
          }
          .admin-main-content {
            margin-left: 0 !important;
          }
        }
        .admin-nav-item.active {
          font-weight: 500;
        }
      `}</style>
    </div>
  )
}
