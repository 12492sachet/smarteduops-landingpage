import type { AdminSidebarData } from '@/types'

export const adminSidebarData: AdminSidebarData = {
  user: {
    name: 'Admin',
    avatar: '/assets/img/person/person-m-3.webp',
    status: 'online'
  },
  menu: [
    { id: 'overview', label: 'Overview', icon: 'bi bi-house', href: '/admin/dashboard' },
    {
      id: 'academics-group',
      label: 'Academics',
      icon: 'bi bi-book',
      children: [
        { id: 'students', label: 'Students', icon: 'bi bi-person', href: '/admin/dashboard/students' },
        { id: 'parents', label: 'Parents', icon: 'bi bi-people', href: '/admin/dashboard/parents' },
        { id: 'teachers', label: 'Teachers', icon: 'bi bi-person-badge', href: '/admin/dashboard/teachers' },
        { id: 'classes', label: 'Classes & Subjects', icon: 'bi bi-journal-bookmark', href: '/admin/dashboard/classes' },
        { id: 'timetable', label: 'Timetable', icon: 'bi bi-calendar-week', href: '/admin/dashboard/timetable' },
        { id: 'attendance', label: 'Attendance', icon: 'bi bi-check2-square', href: '/admin/dashboard/attendance' },
        { id: 'library', label: 'Library', icon: 'bi bi-book-half', href: '/admin/dashboard/library' }
      ]
    },
    {
      id: 'student-life-group',
      label: 'Student Life',
      icon: 'bi bi-building',
      children: [
        { id: 'accommodation', label: 'Accommodation', icon: 'bi bi-house-door', href: '/admin/dashboard/accommodation' },
        { id: 'transport', label: 'Transport', icon: 'bi bi-bus-front', href: '/admin/dashboard/transport' }
      ]
    },
    {
      id: 'exams-group',
      label: 'Exams & Results',
      icon: 'bi bi-clipboard-data',
      children: [
        { id: 'manage-exams', label: 'Manage Exams', icon: 'bi bi-pencil-square', href: '/admin/dashboard/exams' },
        { id: 'exam-schedule', label: 'Exam Schedule', icon: 'bi bi-calendar-event', href: '/admin/dashboard/exam-schedule' },
        { id: 'enter-results', label: 'Enter Results', icon: 'bi bi-trophy', href: '/admin/dashboard/results' },
        { id: 'performance', label: 'Performance Analytics', icon: 'bi bi-graph-up', href: '/admin/dashboard/performance' }
      ]
    },
    {
      id: 'finance-group',
      label: 'Finance',
      icon: 'bi bi-wallet2',
      children: [
        { id: 'fees', label: 'Fee Collection', icon: 'bi bi-credit-card', href: '/admin/dashboard/fees' },
        { id: 'invoices', label: 'Invoices', icon: 'bi bi-receipt', href: '/admin/dashboard/billing-invoices' },
        { id: 'budget', label: 'Budget', icon: 'bi bi-pie-chart', href: '/admin/dashboard/budget' },
        { id: 'expenses', label: 'Expenses', icon: 'bi bi-cart', href: '/admin/dashboard/expenses' }
      ]
    },
    {
      id: 'communication-group',
      label: 'Communication',
      icon: 'bi bi-chat-dots',
      children: [
        { id: 'announcements', label: 'Announcements', icon: 'bi bi-megaphone', href: '/admin/dashboard/announcements' },
        { id: 'sms', label: 'SMS to Parents', icon: 'bi bi-chat-text', href: '/admin/dashboard/sms-logs' },
        { id: 'visitors', label: 'Visitors Log', icon: 'bi bi-door-open', href: '/admin/dashboard/visitors' }
      ]
    },
    {
      id: 'system-group',
      label: 'System',
      icon: 'bi bi-gear',
      children: [
        { id: 'tenants', label: 'Tenants', icon: 'bi bi-building', href: '/admin/dashboard/tenants' },
        { id: 'users', label: 'Users & Roles', icon: 'bi bi-shield-lock', href: '/admin/dashboard/global-users' },
        { id: 'plans', label: 'Plans', icon: 'bi bi-box', href: '/admin/dashboard/plans' },
        { id: 'features', label: 'Features', icon: 'bi bi-toggle-on', href: '/admin/dashboard/features' },
        { id: 'subscriptions', label: 'Subscriptions', icon: 'bi bi-credit-card', href: '/admin/dashboard/subscriptions' },
        { id: 'audit', label: 'Audit Logs', icon: 'bi bi-activity', href: '/admin/dashboard/audit-logs' }
      ]
    }
  ]
}
