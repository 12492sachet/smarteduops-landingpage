import type { SidebarData } from '@/types/sidebar'

function withBase(menu: SidebarData['menu'], role: 'teachers' | 'parents' | 'students'): SidebarData['menu'] {
  const prefix = `/portal/${role}`
  return menu.map((item) => ({
    ...item,
    href: item.href ? item.href.replace(/^\/(teachers|parents|students)/, prefix) : undefined,
    children: item.children ? withBase(item.children, role) : undefined,
  }))
}

const teacherMenu: SidebarData['menu'] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bx bx-home-circle', href: '/teachers/dashboard' },
  {
    id: 'students',
    label: 'Students',
    icon: 'bx bx-group',
    tab: 'students',
    children: [
      { id: 'student-list', label: 'Student List', icon: 'bx bx-list-ul', href: '/teachers/dashboard/students' },
      { id: 'student-details', label: 'Student Details', icon: 'bx bx-user', href: '/teachers/dashboard/students/details' },
    ],
  },
  {
    id: 'attendance',
    label: 'Attendance',
    icon: 'bx bx-check-square',
    tab: 'attendance',
    children: [
      { id: 'mark-attendance', label: 'Mark Attendance', icon: 'bx bx-edit', href: '/teachers/dashboard/attendance/mark' },
      { id: 'view-attendance', label: 'View Attendance', icon: 'bx bx-show', href: '/teachers/dashboard/attendance/view' },
    ],
  },
  {
    id: 'schedule',
    label: 'Schedule',
    icon: 'bx bx-time',
    tab: 'schedule',
    children: [
      { id: 'timetable', label: 'Timetable', icon: 'bx bx-calendar', href: '/teachers/dashboard/schedule/timetable' },
      { id: 'manage-classes', label: 'Manage Classes', icon: 'bx bx-task', href: '/teachers/dashboard/schedule/manage' },
    ],
  },
  {
    id: 'homework',
    label: 'Homework',
    icon: 'bx bx-book',
    tab: 'homework',
    children: [
      { id: 'assign-homework', label: 'Assign Homework', icon: 'bx bx-plus-circle', href: '/teachers/dashboard/homework/assign' },
      { id: 'review-homework', label: 'Review Homework', icon: 'bx bx-show', href: '/teachers/dashboard/homework/review' },
    ],
  },
  {
    id: 'grades',
    label: 'Grades',
    icon: 'bx bx-file',
    tab: 'grades',
    children: [
      { id: 'enter-grades', label: 'Enter Grades', icon: 'bx bx-edit', href: '/teachers/dashboard/grades/enter' },
      { id: 'review-grades', label: 'Review Grades', icon: 'bx bx-show', href: '/teachers/dashboard/grades/review' },
    ],
  },
  {
    id: 'promote',
    label: 'Promote Students',
    icon: 'bx bx-arrow-to-top',
    tab: 'promote',
    children: [{ id: 'promote', label: 'Promote Students', icon: 'bx bx-up-arrow-alt', href: '/teachers/dashboard/promote' }],
  },
  {
    id: 'online-assessments',
    label: 'Assessments',
    icon: 'bx bx-laptop',
    tab: 'assessments',
    children: [
      { id: 'create-exam', label: 'Create Exam', icon: 'bx bx-plus-circle', href: '/teachers/dashboard/assessments/create' },
      { id: 'manage-exams', label: 'Manage Exams', icon: 'bx bx-edit', href: '/teachers/dashboard/assessments/manage' },
    ],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'bx bx-user',
    tab: 'profile',
    children: [{ id: 'my-profile', label: 'My Profile', icon: 'bx bx-id-card', href: '/teachers/dashboard/profile' }],
  },
]

const parentMenu: SidebarData['menu'] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bx bx-home-circle', href: '/parents/dashboard' },
  {
    id: 'academics',
    label: 'Academics',
    icon: 'bx bx-book',
    tab: 'academics',
    children: [
      { id: 'timetable', label: 'Timetable', icon: 'bx bx-calendar', href: '/parents/dashboard/timetable' },
      { id: 'attendance', label: 'Attendance', icon: 'bx bx-check-square', href: '/parents/dashboard/attendance' },
    ],
  },
  {
    id: 'exams',
    label: 'Exams',
    icon: 'bx bx-spreadsheet',
    tab: 'exams',
    children: [
      { id: 'exam-list', label: 'Exams', icon: 'bx bx-file', href: '/parents/dashboard/exams' },
      { id: 'exam-schedule', label: 'Exam Schedule', icon: 'bx bx-calendar-event', href: '/parents/dashboard/exam-schedule' },
      { id: 'exam-results', label: 'Results', icon: 'bx bx-bar-chart-alt', href: '/parents/dashboard/exam-results' },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    icon: 'bx bx-wallet',
    tab: 'fees',
    children: [
      { id: 'fees-overview', label: 'Fees Overview', icon: 'bx bx-money', href: '/parents/dashboard/fees' },
      { id: 'payment-history', label: 'Payment History', icon: 'bx bx-receipt', href: '/parents/dashboard/payment-history' },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    icon: 'bx bx-building-house',
    tab: 'campus',
    children: [
      { id: 'accommodation', label: 'Accommodation', icon: 'bx bx-bed', href: '/parents/dashboard/accommodation' },
      { id: 'transport', label: 'Transport', icon: 'bx bx-bus', href: '/parents/dashboard/transport' },
      { id: 'notifications', label: 'Notifications', icon: 'bx bx-bell', href: '/parents/dashboard/notifications' },
    ],
  },
  {
    id: 'communication',
    label: 'Communication',
    icon: 'bx bx-chat',
    tab: 'communication',
    children: [{ id: 'chats', label: 'Messages', icon: 'bx bx-message-rounded', href: '/parents/dashboard/chats' }],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'bx bx-user',
    tab: 'profile',
    children: [{ id: 'my-profile', label: 'My Profile', icon: 'bx bx-id-card', href: '/parents/dashboard/profile' }],
  },
]

const studentMenu: SidebarData['menu'] = [
  { id: 'dashboard', label: 'Dashboard', icon: 'bx bx-home-circle', href: '/students/dashboard' },
  {
    id: 'academics',
    label: 'Academics',
    icon: 'bx bx-book',
    tab: 'academics',
    children: [
      { id: 'timetable', label: 'Timetable', icon: 'bx bx-calendar', href: '/students/dashboard/timetable' },
      { id: 'attendance', label: 'Attendance', icon: 'bx bx-check-square', href: '/students/dashboard/attendance' },
      { id: 'homework', label: 'Homework', icon: 'bx bx-task', href: '/students/dashboard/homework' },
      { id: 'digital-library', label: 'Digital Library', icon: 'bx bx-library', href: '/students/dashboard/digital-library' },
      { id: 'simulations', label: 'Simulations', icon: 'bx bx-cube', href: '/students/dashboard/simulations' },
    ],
  },
  {
    id: 'exams',
    label: 'Exams',
    icon: 'bx bx-spreadsheet',
    tab: 'exams',
    children: [
      { id: 'exam-list', label: 'Exams', icon: 'bx bx-file', href: '/students/dashboard/exams' },
      { id: 'exam-schedule', label: 'Exam Schedule', icon: 'bx bx-calendar-event', href: '/students/dashboard/exam-schedule' },
      { id: 'exam-results', label: 'Results', icon: 'bx bx-bar-chart-alt', href: '/students/dashboard/exam-results' },
    ],
  },
  {
    id: 'online',
    label: 'Online Assessments',
    icon: 'bx bx-globe',
    tab: 'online',
    children: [
      { id: 'online-exams', label: 'Online Exams', icon: 'bx bx-laptop', href: '/students/dashboard/online-exams' },
      { id: 'surveys', label: 'Surveys', icon: 'bx bx-poll', href: '/students/dashboard/surveys' },
    ],
  },
  {
    id: 'fees',
    label: 'Fees',
    icon: 'bx bx-wallet',
    tab: 'fees',
    children: [
      { id: 'fees-overview', label: 'Fees Overview', icon: 'bx bx-money', href: '/students/dashboard/fees' },
      { id: 'payment-history', label: 'Payment History', icon: 'bx bx-receipt', href: '/students/dashboard/payment-history' },
    ],
  },
  {
    id: 'campus-life',
    label: 'Campus Life',
    icon: 'bx bx-building-house',
    tab: 'campus',
    children: [
      { id: 'accommodation', label: 'Accommodation', icon: 'bx bx-bed', href: '/students/dashboard/accommodation' },
      { id: 'transport', label: 'Transport', icon: 'bx bx-bus', href: '/students/dashboard/transport' },
      { id: 'library', label: 'Library', icon: 'bx bx-book-open', href: '/students/dashboard/library' },
      { id: 'notifications', label: 'Notifications', icon: 'bx bx-bell', href: '/students/dashboard/notifications' },
    ],
  },
  {
    id: 'communication',
    label: 'Communication',
    icon: 'bx bx-chat',
    tab: 'communication',
    children: [{ id: 'chats', label: 'Messages', icon: 'bx bx-message-rounded', href: '/students/dashboard/chats' }],
  },
  {
    id: 'profile',
    label: 'Profile',
    icon: 'bx bx-user',
    tab: 'profile',
    children: [{ id: 'my-profile', label: 'My Profile', icon: 'bx bx-id-card', href: '/students/dashboard/profile' }],
  },
]

export const delightTeacherSidebarData: SidebarData = {
  user: { name: 'Teacher', avatar: '/assets/img/person/person-f-5.webp', status: 'online' },
  menu: withBase(teacherMenu, 'teachers'),
}

export const delightParentSidebarData: SidebarData = {
  user: { name: 'Parent', avatar: '/assets/img/person/person-f-5.webp', status: 'online' },
  menu: withBase(parentMenu, 'parents'),
}

export const delightStudentSidebarData: SidebarData = {
  user: { name: 'Student', avatar: '/assets/img/person/person-f-5.webp', status: 'online' },
  menu: withBase(studentMenu, 'students'),
}
