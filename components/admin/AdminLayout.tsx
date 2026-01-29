'use client'

import { useState, ReactNode } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  Package, 
  Star, 
  CreditCard, 
  FileText, 
  Mail, 
  MessageSquare, 
  Activity,
  BarChart3,
  Menu,
  X,
  Settings,
  LogOut
} from 'lucide-react'

interface AdminLayoutProps {
  children: ReactNode
}

const menuItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/admin/tenants', icon: Building2, label: 'Tenants' },
  { href: '/admin/global-users', icon: Users, label: 'Global Users' },
  { href: '/admin/plans', icon: Package, label: 'Plans' },
  { href: '/admin/features', icon: Star, label: 'Features' },
  { href: '/admin/plan-features', icon: Star, label: 'Plan Features' },
  { href: '/admin/subscriptions', icon: CreditCard, label: 'Subscriptions' },
  { href: '/admin/billing-invoices', icon: FileText, label: 'Billing Invoices' },
  { href: '/admin/email-logs', icon: Mail, label: 'Email Logs' },
  { href: '/admin/sms-logs', icon: MessageSquare, label: 'SMS Logs' },
  { href: '/admin/audit-logs', icon: Activity, label: 'Audit Logs' },
  { href: '/admin/tenant-usage', icon: BarChart3, label: 'Tenant Usage' },
]

export default function AdminLayout({ children }: AdminLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()

  return (
    <div className="admin-layout d-flex" style={{ minHeight: '100vh' }}>
      {/* Sidebar */}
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
          paddingTop: '70px'
        }}
      >
        <div className="sidebar-content p-3">
          <div className="d-flex justify-content-between align-items-center mb-4">
            {sidebarOpen && (
              <h5 className="mb-0 fw-bold" style={{ color: 'var(--heading-color)' }}>
                Admin Panel
              </h5>
            )}
            <button
              className="btn btn-link p-0"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ color: 'var(--accent-color)' }}
            >
              {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

          <nav className="admin-nav">
            {menuItems.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href || pathname?.startsWith(item.href + '/')
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`admin-nav-item d-flex align-items-center mb-2 p-3 rounded ${
                    isActive ? 'active' : ''
                  }`}
                  style={{
                    textDecoration: 'none',
                    color: isActive ? 'var(--contrast-color)' : 'var(--default-color)',
                    backgroundColor: isActive ? 'var(--accent-color)' : 'transparent',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'rgba(4, 65, 95, 0.1)'
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = 'transparent'
                    }
                  }}
                >
                  <Icon size={20} className="me-3" />
                  {sidebarOpen && <span>{item.label}</span>}
                </Link>
              )
            })}
          </nav>
        </div>
      </aside>

      {/* Main Content */}
      <div 
        className="admin-main-content flex-grow-1"
        style={{
          marginLeft: sidebarOpen ? '280px' : '80px',
          transition: 'margin-left 0.3s ease',
          backgroundColor: 'var(--background-color)',
          minHeight: '100vh'
        }}
      >
        {/* Top Bar */}
        <header 
          className="admin-topbar d-flex align-items-center justify-content-between p-3"
          style={{
            backgroundColor: 'var(--surface-color)',
            borderBottom: '1px solid #e0e0e0',
            position: 'sticky',
            top: 0,
            zIndex: 999,
            height: '70px'
          }}
        >
          <div className="d-flex align-items-center">
            <button
              className="btn btn-link d-lg-none me-3"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              style={{ color: 'var(--accent-color)' }}
            >
              <Menu size={24} />
            </button>
            <h4 className="mb-0" style={{ color: 'var(--heading-color)' }}>
              {menuItems.find(item => pathname === item.href || pathname?.startsWith(item.href + '/'))?.label || 'Admin Dashboard'}
            </h4>
          </div>
          
          <div className="d-flex align-items-center gap-3">
            <button className="btn btn-link" style={{ color: 'var(--accent-color)' }}>
              <Settings size={20} />
            </button>
            <button className="btn btn-link" style={{ color: 'var(--accent-color)' }}>
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-4" style={{ minHeight: 'calc(100vh - 70px)' }}>
          {children}
        </main>
      </div>

      <style jsx>{`
        @media (max-width: 768px) {
          .admin-sidebar {
            transform: ${sidebarOpen ? 'translateX(0)' : 'translateX(-100%)'};
            width: 280px !important;
          }
          .admin-main-content {
            margin-left: 0 !important;
          }
        }
      `}</style>
    </div>
  )
}
