/**
 * Portal (parents, teachers, students) API route paths.
 * Login endpoints and tenant context are used for multi-tenant scoping.
 */
export const portalApiRoutes = {
  // Auth
  parentLogin: 'auth/portal/parent/login',
  teacherLogin: 'auth/portal/teacher/login',
  studentLogin: 'auth/portal/student/login',
  // Parent
  parentDash: 'parent/dashboard',
  parendStd: 'parent/student',
  feesIndex: 'parent/fees',
  payments: 'parent/fees/payments',
  totalPaid: 'parent/fees/payments/total',
  payFees: 'parent/fees/pay',
  editAccount: 'parent/update',
  updateParentPass: 'parent/password/update',
  updateImage: 'parent/image/update',
  updateChildImage: 'parent/child/image/update',
  viewChildAttendance: 'parent/child/attendance',
  teacherDash: 'teacher/dashboard',
  studentDash: 'student/dashboard',
  // Teacher
  teacherClasses: 'teacher/classes',
  teacherStudents: 'teacher/students',
  teacherAttendance: 'teacher/attendance',
  teacherHomework: 'teacher/homework',
  // Student
  studentProfile: 'student/profile',
  studentAttendance: 'student/attendance',
  studentGrades: 'student/grades',
  studentAssignments: 'student/assignments',
  studentTimetable: 'student/schedule',
}
