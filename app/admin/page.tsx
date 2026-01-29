'use client'

import { useState, useEffect } from 'react'
import { 
  Building2, 
  Users, 
  CreditCard, 
  TrendingUp, 
  Mail, 
  MessageSquare,
  Activity,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  Package,
  FileText
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/lib/utils/admin'

interface DashboardStats {
  totalTenants: number
  activeTenants: number
  totalUsers: number
  totalSubscriptions: number
  activeSubscriptions: number
  totalRevenue: number
  pendingInvoices: number
  emailLogsToday: number
  smsLogsToday: number
  recentActivity: any[]
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<DashboardStats>({
    totalTenants: 0,
    activeTenants: 0,
    totalUsers: 0,
    totalSubscriptions: 0,
    activeSubscriptions: 0,
    totalRevenue: 0,
    pendingInvoices: 0,
    emailLogsToday: 0,
    smsLogsToday: 0,
    recentActivity: []
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // TODO: Replace with actual API calls
    // For now, using mock data stored in state
    setTimeout(() => {
      setStats({
        totalTenants: 45,
        activeTenants: 38,
        totalUsers: 12,
        totalSubscriptions: 42,
        activeSubscriptions: 35,
        totalRevenue: 1250000,
        pendingInvoices: 8,
        emailLogsToday: 1245,
        smsLogsToday: 3421,
        recentActivity: []
      })
      setLoading(false)
    }, 500)
  }, [])

  const statCards = [
    {
      title: 'Total Tenants',
      value: stats.totalTenants,
      subtitle: `${stats.activeTenants} active`,
      icon: Building2,
      color: 'primary',
      trend: '+12%'
    },
    {
      title: 'Global Users',
      value: stats.totalUsers,
      subtitle: 'Admin users',
      icon: Users,
      color: 'info',
      trend: '+5%'
    },
    {
      title: 'Active Subscriptions',
      value: stats.activeSubscriptions,
      subtitle: `of ${stats.totalSubscriptions} total`,
      icon: CreditCard,
      color: 'success',
      trend: '+8%'
    },
    {
      title: 'Total Revenue',
      value: formatCurrency(stats.totalRevenue),
      subtitle: 'All time',
      icon: DollarSign,
      color: 'warning',
      trend: '+15%'
    },
    {
      title: 'Pending Invoices',
      value: stats.pendingInvoices,
      subtitle: 'Requires attention',
      icon: AlertCircle,
      color: 'danger',
      trend: '-3'
    },
    {
      title: 'Email Logs Today',
      value: stats.emailLogsToday,
      subtitle: 'Messages sent',
      icon: Mail,
      color: 'primary',
      trend: '+24%'
    },
    {
      title: 'SMS Logs Today',
      value: stats.smsLogsToday,
      subtitle: 'Messages sent',
      icon: MessageSquare,
      color: 'info',
      trend: '+18%'
    },
    {
      title: 'System Health',
      value: '98%',
      subtitle: 'Uptime',
      icon: Activity,
      color: 'success',
      trend: 'Stable'
    }
  ]

  return (
    <div className="admin-dashboard">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="mb-1" style={{ color: 'var(--heading-color)' }}>Dashboard Overview</h2>
          <p className="text-muted mb-0">Welcome back! Here's what's happening with your schools.</p>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          {/* Stats Grid */}
          <div className="row g-4 mb-4">
            {statCards.map((stat, index) => {
              const Icon = stat.icon
              return (
                <div key={index} className="col-xl-3 col-lg-4 col-md-6">
                  <div 
                    className="card h-100 shadow-sm border-0"
                    style={{ 
                      backgroundColor: 'var(--surface-color)',
                      transition: 'transform 0.2s ease, box-shadow 0.2s ease'
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = 'translateY(-4px)'
                      e.currentTarget.style.boxShadow = '0 8px 16px rgba(0,0,0,0.1)'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = 'translateY(0)'
                      e.currentTarget.style.boxShadow = '0 2px 4px rgba(0,0,0,0.05)'
                    }}
                  >
                    <div className="card-body">
                      <div className="d-flex justify-content-between align-items-start mb-3">
                        <div 
                          className="p-3 rounded"
                          style={{ 
                            backgroundColor: `var(--accent-color)`,
                            opacity: 0.1
                          }}
                        >
                          <Icon 
                            size={24} 
                            style={{ color: 'var(--accent-color)' }}
                          />
                        </div>
                        <span 
                          className="badge"
                          style={{ 
                            backgroundColor: `rgba(4, 65, 95, 0.1)`,
                            color: 'var(--accent-color)',
                            fontSize: '0.75rem'
                          }}
                        >
                          {stat.trend}
                        </span>
                      </div>
                      <h3 className="mb-1" style={{ color: 'var(--heading-color)', fontSize: '1.75rem' }}>
                        {stat.value}
                      </h3>
                      <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                        {stat.title}
                      </p>
                      {stat.subtitle && (
                        <p className="text-muted mt-1 mb-0" style={{ fontSize: '0.75rem' }}>
                          {stat.subtitle}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Charts and Analytics */}
          <div className="row g-4">
            <div className="col-lg-8">
              <div 
                className="card shadow-sm border-0"
                style={{ backgroundColor: 'var(--surface-color)' }}
              >
                <div className="card-header bg-transparent border-0 pb-0">
                  <h5 className="mb-0" style={{ color: 'var(--heading-color)' }}>
                    Revenue Trends
                  </h5>
                </div>
                <div className="card-body">
                  <div 
                    className="d-flex align-items-center justify-content-center"
                    style={{ minHeight: '300px', color: 'var(--default-color)' }}
                  >
                    <div className="text-center">
                      <TrendingUp size={48} className="mb-3 text-muted" />
                      <p className="text-muted">Chart visualization will be implemented here</p>
                      <small className="text-muted">Integration with charting library pending</small>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-lg-4">
              <div 
                className="card shadow-sm border-0 h-100"
                style={{ backgroundColor: 'var(--surface-color)' }}
              >
                <div className="card-header bg-transparent border-0 pb-0">
                  <h5 className="mb-0" style={{ color: 'var(--heading-color)' }}>
                    Recent Activity
                  </h5>
                </div>
                <div className="card-body">
                  {stats.recentActivity.length === 0 ? (
                    <div className="text-center py-4">
                      <Activity size={32} className="mb-2 text-muted" />
                      <p className="text-muted mb-0" style={{ fontSize: '0.875rem' }}>
                        No recent activity
                      </p>
                    </div>
                  ) : (
                    <div className="list-group list-group-flush">
                      {stats.recentActivity.map((activity, index) => (
                        <div key={index} className="list-group-item border-0 px-0">
                          <div className="d-flex align-items-start">
                            <CheckCircle2 size={16} className="mt-1 me-2 text-success" />
                            <div className="flex-grow-1">
                              <p className="mb-1" style={{ fontSize: '0.875rem' }}>
                                {activity.message}
                              </p>
                              <small className="text-muted">
                                {formatDate(activity.createdAt)}
                              </small>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="row g-4 mt-4">
            <div className="col-12">
              <div 
                className="card shadow-sm border-0"
                style={{ backgroundColor: 'var(--surface-color)' }}
              >
                <div className="card-header bg-transparent border-0">
                  <h5 className="mb-0" style={{ color: 'var(--heading-color)' }}>
                    Quick Actions
                  </h5>
                </div>
                <div className="card-body">
                  <div className="row g-3">
                    <div className="col-md-3">
                      <a 
                        href="/admin/tenants/new" 
                        className="btn btn-primary w-100 d-flex align-items-center justify-content-center"
                      >
                        <Building2 size={18} className="me-2" />
                        Add New Tenant
                      </a>
                    </div>
                    <div className="col-md-3">
                      <a 
                        href="/admin/global-users/new" 
                        className="btn btn-info w-100 d-flex align-items-center justify-content-center"
                      >
                        <Users size={18} className="me-2" />
                        Add Global User
                      </a>
                    </div>
                    <div className="col-md-3">
                      <a 
                        href="/admin/plans/new" 
                        className="btn btn-success w-100 d-flex align-items-center justify-content-center"
                      >
                        <Package size={18} className="me-2" />
                        Create Plan
                      </a>
                    </div>
                    <div className="col-md-3">
                      <a 
                        href="/admin/billing-invoices" 
                        className="btn btn-warning w-100 d-flex align-items-center justify-content-center"
                      >
                        <FileText size={18} className="me-2" />
                        View Invoices
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
