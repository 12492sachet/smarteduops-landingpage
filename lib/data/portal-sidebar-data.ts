import type { SidebarItem } from '@/types'

const base = (portal: 'parents' | 'teachers' | 'students' | 'school') => `/portal/${portal}`

export const parentPortalMenu: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi bi-house-door', href: `${base('parents')}/dashboard` },
  {
    id: 'academics',
    label: 'Academics',
    icon: 'bi bi-book',
    children: [
      { id: 'timetable', label: 'Timetable', icon: 'bi bi-calendar-week', href: `${base('parents')}/dashboard/timetable` },
      { id: 'attendance', label: 'Attendance', icon: 'bi bi-check2-square', href: `${base('parents')}/dashboard/attendance` },
    ],
  },
  {
    id: 'exams',
    label: 'Exams',
    icon: 'bi bi-clipboard-data',
    children: [
      { id: 'exams-list', label: 'Exams', icon: 'bi bi-file-text', href: `${base('parents')}/dashboard/exams` },
      { id: 'exam-schedule', label: 'Exam Schedule', icon: 'bi bi-calendar-event', href: `${base('parents')}/dashboard/exam-schedule` },
      { id: 'exam-results', label: 'Results', icon: 'bi bi-graph-up', href: `${base('parents')}/dashboard/exam-results` },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    icon: 'bi bi-wallet2',
    children: [
      { id: 'fees-overview', label: 'Fees Overview', icon: 'bi bi-cash-stack', href: `${base('parents')}/dashboard/fees` },
      { id: 'payment-history', label: 'Payment History', icon: 'bi bi-receipt', href: `${base('parents')}/dashboard/payment-history` },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    icon: 'bi bi-building',
    children: [
      { id: 'accommodation', label: 'Accommodation', icon: 'bi bi-house-door', href: `${base('parents')}/dashboard/accommodation` },
      { id: 'transport', label: 'Transport', icon: 'bi bi-bus-front', href: `${base('parents')}/dashboard/transport` },
      { id: 'notifications', label: 'Notifications', icon: 'bi bi-bell', href: `${base('parents')}/dashboard/notifications` },
    ],
  },
  {
    id: 'communication',
    label: 'Communication',
    icon: 'bi bi-chat-dots',
    children: [
      { id: 'chats', label: 'Messages', icon: 'bi bi-chat-text', href: `${base('parents')}/dashboard/chats` },
    ],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'bi bi-person',
    children: [
      { id: 'my-profile', label: 'My Profile', icon: 'bi bi-person-badge', href: `${base('parents')}/dashboard/profile` },
    ],
  },
]

export const teacherPortalMenu: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi bi-house-door', href: `${base('teachers')}/dashboard` },
  {
    id: 'students',
    label: 'Students',
    icon: 'bi bi-people',
    children: [
      { id: 'student-list', label: 'Student List', icon: 'bi bi-list-ul', href: `${base('teachers')}/dashboard/students` },
      { id: 'student-details', label: 'Student Details', icon: 'bi bi-person', href: `${base('teachers')}/dashboard/students/details` },
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: 'bi bi-check2-square',
    children: [
      { id: 'mark-attendance', label: 'Mark Attendance', icon: 'bi bi-pencil-square', href: `${base('teachers')}/dashboard/attendance/mark` },
      { id: 'view-attendance', label: 'View Attendance', icon: 'bi bi-eye', href: `${base('teachers')}/dashboard/attendance/view` },
    ],
  },
  {
    id: 'schedule',
    label: 'Schedule',
    icon: 'bi bi-clock',
    children: [
      { id: 'timetable', label: 'Timetable', icon: 'bi bi-calendar-week', href: `${base('teachers')}/dashboard/schedule/timetable` },
      { id: 'manage-classes', label: 'Manage Classes', icon: 'bi bi-list-task', href: `${base('teachers')}/dashboard/schedule/manage` },
    ],
  },
  {
    id: 'homework',
    label: 'Homework',
    icon: 'bi bi-journal-text',
    children: [
      { id: 'assign-homework', label: 'Assign Homework', icon: 'bi bi-plus-circle', href: `${base('teachers')}/dashboard/homework/assign` },
      { id: 'review-homework', label: 'Review Homework', icon: 'bi bi-eye', href: `${base('teachers')}/dashboard/homework/review` },
    ],
  },
  {
    id: 'grades',
    label: 'Grades',
    icon: 'bi bi-file-text',
    children: [
      { id: 'enter-grades', label: 'Enter Grades', icon: 'bi bi-pencil-square', href: `${base('teachers')}/dashboard/grades/enter` },
      { id: 'review-grades', label: 'Review Grades', icon: 'bi bi-eye', href: `${base('teachers')}/dashboard/grades/review` },
    ],
  },
  {
    id: 'promote',
    label: 'Promote Students',
    icon: 'bi bi-arrow-up-circle',
    children: [
      { id: 'promote', label: 'Promote', icon: 'bi bi-arrow-up', href: `${base('teachers')}/dashboard/promote` },
    ],
  },
  {
    id: 'assessments',
    label: 'Assessments',
    icon: 'bi bi-laptop',
    children: [
      { id: 'create-exam', label: 'Create Exam', icon: 'bi bi-plus-circle', href: `${base('teachers')}/dashboard/assessments/create` },
      { id: 'manage-exams', label: 'Manage Exams', icon: 'bi bi-pencil-square', href: `${base('teachers')}/dashboard/assessments/manage` },
    ],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'bi bi-person',
    children: [
      { id: 'my-profile', label: 'My Profile', icon: 'bi bi-person-badge', href: `${base('teachers')}/dashboard/profile` },
    ],
  },
]

export const studentPortalMenu: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi bi-house-door', href: `${base('students')}/dashboard` },
  {
    id: 'academics',
    label: 'Academics',
    icon: 'bi bi-book',
    children: [
      { id: 'timetable', label: 'Timetable', icon: 'bi bi-calendar-week', href: `${base('students')}/dashboard/timetable` },
      { id: 'attendance', label: 'Attendance', icon: 'bi bi-check2-square', href: `${base('students')}/dashboard/attendance` },
      { id: 'homework', label: 'Homework', icon: 'bi bi-journal-text', href: `${base('students')}/dashboard/homework` },
      { id: 'digital-library', label: 'Digital Library', icon: 'bi bi-book-half', href: `${base('students')}/dashboard/digital-library` },
      { id: 'simulations', label: 'Simulations', icon: 'bi bi-cpu', href: `${base('students')}/dashboard/simulations` },
    ],
  },
  {
    id: 'exams',
    label: 'Exams',
    icon: 'bi bi-clipboard-data',
    children: [
      { id: 'exams-list', label: 'Exams', icon: 'bi bi-file-text', href: `${base('students')}/dashboard/exams` },
      { id: 'exam-schedule', label: 'Exam Schedule', icon: 'bi bi-calendar-event', href: `${base('students')}/dashboard/exam-schedule` },
      { id: 'exam-results', label: 'Results', icon: 'bi bi-graph-up', href: `${base('students')}/dashboard/exam-results` },
    ],
  },
  {
    id: 'online',
    label: 'Online Assessments',
    icon: 'bi bi-globe',
    children: [
      { id: 'online-exams', label: 'Online Exams', icon: 'bi bi-laptop', href: `${base('students')}/dashboard/online-exams` },
      { id: 'surveys', label: 'Surveys', icon: 'bi bi-bar-chart', href: `${base('students')}/dashboard/surveys` },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    icon: 'bi bi-wallet2',
    children: [
      { id: 'fees-overview', label: 'Fees Overview', icon: 'bi bi-cash-stack', href: `${base('students')}/dashboard/fees` },
      { id: 'payment-history', label: 'Payment History', icon: 'bi bi-receipt', href: `${base('students')}/dashboard/payment-history` },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    icon: 'bi bi-building',
    children: [
      { id: 'accommodation', label: 'Accommodation', icon: 'bi bi-house-door', href: `${base('students')}/dashboard/accommodation` },
      { id: 'transport', label: 'Transport', icon: 'bi bi-bus-front', href: `${base('students')}/dashboard/transport` },
      { id: 'library', label: 'Library', icon: 'bi bi-book-half', href: `${base('students')}/dashboard/library` },
      { id: 'notifications', label: 'Notifications', icon: 'bi bi-bell', href: `${base('students')}/dashboard/notifications` },
    ],
  },
  {
    id: 'communication',
    label: 'Communication',
    icon: 'bi bi-chat-dots',
    children: [
      { id: 'chats', label: 'Messages', icon: 'bi bi-chat-text', href: `${base('students')}/dashboard/chats` },
    ],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'bi bi-person',
    children: [
      { id: 'my-profile', label: 'My Profile', icon: 'bi bi-person-badge', href: `${base('students')}/dashboard/profile` },
    ],
  },
]

export const schoolPortalMenu: SidebarItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bi bi-house-door', href: `${base('school')}/dashboard` },
  {
    id: 'academics',
    label: 'Academics',
    icon: 'bi bi-book',
    children: [
      { id: 'students', label: 'Students', icon: 'bi bi-person', href: `${base('school')}/dashboard/students` },
      { id: 'teachers', label: 'Teachers', icon: 'bi bi-person-badge', href: `${base('school')}/dashboard/teachers` },
      { id: 'classes', label: 'Classes & Subjects', icon: 'bi bi-journal-bookmark', href: `${base('school')}/dashboard/classes` },
      { id: 'timetable', label: 'Timetable', icon: 'bi bi-calendar-week', href: `${base('school')}/dashboard/timetable` },
      { id: 'attendance', label: 'Attendance', icon: 'bi bi-check2-square', href: `${base('school')}/dashboard/attendance` },
    ],
  },
  {
    id: 'exams',
    label: 'Exams & Results',
    icon: 'bi bi-clipboard-data',
    children: [
      { id: 'manage-exams', label: 'Manage Exams', icon: 'bi bi-pencil-square', href: `${base('school')}/dashboard/exams` },
      { id: 'exam-schedule', label: 'Exam Schedule', icon: 'bi bi-calendar-event', href: `${base('school')}/dashboard/exam-schedule` },
      { id: 'results', label: 'Results', icon: 'bi bi-trophy', href: `${base('school')}/dashboard/results` },
    ],
  },
  {
    id: 'finance',
    label: 'Finance',
    icon: 'bi bi-wallet2',
    children: [
      { id: 'fees', label: 'Fee Collection', icon: 'bi bi-cash-stack', href: `${base('school')}/dashboard/fees` },
      { id: 'invoices', label: 'Invoices', icon: 'bi bi-receipt', href: `${base('school')}/dashboard/invoices` },
    ],
  },
  {
    id: 'profile',
    label: 'Settings',
    icon: 'bi bi-gear',
    children: [
      { id: 'settings', label: 'School Settings', icon: 'bi bi-sliders', href: `${base('school')}/dashboard/settings` },
    ],
  },
]
