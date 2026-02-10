import { apiGet, apiPost, apiPut, apiDelte } from "@/utils/apiUtils";
import { APIResponse } from "./apiTypes";
import { portalApiRoutes } from "./portalApiRoutes";

export const clearAuthData = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("csrf_token");
  localStorage.removeItem("user");
  localStorage.removeItem("portal_role");
  localStorage.removeItem("portal_tenant_id");
};

/** Clear only portal-related auth (e.g. on portal logout). */
export const clearPortalAuth = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("user");
  localStorage.removeItem("portal_role");
  localStorage.removeItem("portal_tenant_id");
};

// Helper function to filter out null, undefined, and empty values
const filterParams = (params: any = {}): any => {
  return Object.fromEntries(
    Object.entries(params).filter(([_, v]) => v !== null && v !== undefined && v !== '')
  );
};

// ==================== AUTH APIs ====================
export const authApi = {
  login: async (credentials: { email: string; password: string }): Promise<APIResponse<any>> => {
    return await apiPost('auth/login', credentials);
  },

  forgotPassword: async (email: string): Promise<APIResponse<any>> => {
    return await apiPost('auth/forgot-password', { email });
  },

  verifyOtp: async (email: string, otp: string): Promise<APIResponse<any>> => {
    return await apiPost('auth/otp', { email, otp });
  },

  recoverPassword: async (email: string, otp: string, newPassword: string): Promise<APIResponse<any>> => {
    return await apiPost('auth/recover-password', { email, otp, newPassword });
  },

  refreshToken: async (refreshToken: string): Promise<APIResponse<any>> => {
    return await apiPost('auth/refresh', { refreshToken });
  },

  loadAnnouncements: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet('announcements', params);
  },
  markAnnouncementAsRead: async (payload: { id: string | number }): Promise<APIResponse<any>> => {
    return await apiPost(`announcements/${payload.id}/markasRead`, {});
  },
};

// ==================== ONBOARDING APIs ====================
export const onboardingApi = {
  schoolOnboard: async (formData: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/onboarding/school-onboard', formData);
  }
};
// ==================== PUBLIC ONBOARDING APIs ====================
export const publicOnboardingApi = {
  schoolOnboard: async (formData: any): Promise<APIResponse<any>> => {
    return await apiPost('onboarding/school-onboard', formData);
  }
};

// ==================== ADMIN DASHBOARD APIs ====================
export const dashboardApi = {
  getStats: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/dashboard/stats', filteredParams);
  },

  getActivity: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/dashboard/activity', filteredParams);
  }
};

// ==================== TENANTS APIs ====================
export const tenantsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/tenants', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/tenants/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/tenants', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`ssadmin/tenants/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/tenants/${id}`, {});
  }
};

// ==================== GLOBAL USERS APIs ====================
export const globalUsersApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/users', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/users/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/users', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`ssadmin/users/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/users/${id}`, {});
  }
};

// ==================== PLANS APIs ====================
export const plansApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/plans', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/plans/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/plans', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`ssadmin/plans/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/plans/${id}`, {});
  }
};

// ==================== SUBSCRIPTIONS APIs ====================
export const subscriptionsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/subscriptions', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/subscriptions/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/subscriptions', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`ssadmin/subscriptions/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/subscriptions/${id}`, {});
  }
};

// ==================== BILLING INVOICES APIs ====================
export const invoicesApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/invoices', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/invoices/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/invoices', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`ssadmin/invoices/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/invoices/${id}`, {});
  }
};

// ==================== FEATURES APIs ====================
export const featuresApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/features', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/features/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/features', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`ssadmin/features/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/features/${id}`, {});
  }
};

// ==================== PLAN FEATURES APIs ====================
export const planFeaturesApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/plan-features', filteredParams);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/plan-features', data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`ssadmin/plan-features/${id}`, {});
  }
};

// ==================== AUDIT LOGS APIs ====================
export const auditLogsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/audit-logs', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/audit-logs/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('ssadmin/audit-logs', data);
  }
};

// ==================== EMAIL LOGS APIs ====================
export const emailLogsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/email-logs', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/email-logs/${id}`);
  }
};

// ==================== SMS LOGS APIs ====================
export const smsLogsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/sms-logs', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/sms-logs/${id}`);
  }
};

// ==================== TENANT USAGE APIs ====================
export const tenantUsageApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('ssadmin/tenant-usage', filteredParams);
  },

  get: async (tenantId: number): Promise<APIResponse<any>> => {
    return await apiGet(`ssadmin/tenant-usage/${tenantId}`);
  }
};
// ==================== EXAM RESULTS (STUDENT MARKS) ====================
export const examResultsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/exam-results', filteredParams);
  },
};

// ==================== CONTACT FORM APIs ====================
export const contactApi = {
  sendMessage: async (data: {
    name: string;
    email: string;
    inquiryType: string;
    message: string;
  }): Promise<APIResponse<any>> => {
    return await apiPost('contact/send-message', data);
  }
};

// ==================== PORTAL AUTH (PARENT / TEACHER / STUDENT LOGIN) ====================
/** After login, backend can return { token, refreshToken?, user, tenantId? }. We store portal_role and portal_tenant_id for tenant-scoped requests. */
export const portalAuthApi = {
  parentLogin: async (payload: { admissionNumber?: string; phone?: string; password: string }): Promise<APIResponse<any>> => {
    const res = await apiPost(portalApiRoutes.parentLogin, {
      admissionNumber: payload.admissionNumber || payload.phone,
      password: payload.password,
    });
    if (res.success && res.data?.token) {
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user || {}));
      if (res.data.refresh_token) localStorage.setItem("refresh_token", res.data.refresh_token);
      localStorage.setItem("portal_role", "parents");
      if (res.data.tenantId != null) localStorage.setItem("portal_tenant_id", String(res.data.tenantId));
      else if (res.data.user?.tenantId != null) localStorage.setItem("portal_tenant_id", String(res.data.user.tenantId));
    }
    return res;
  },
  teacherLogin: async (payload: { email: string; password: string }): Promise<APIResponse<any>> => {
    const res = await apiPost(portalApiRoutes.teacherLogin, payload);
    if (res.success && res.data?.token) {
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user || {}));
      if (res.data.refresh_token) localStorage.setItem("refresh_token", res.data.refresh_token);
      localStorage.setItem("portal_role", "teachers");
      if (res.data.tenantId != null) localStorage.setItem("portal_tenant_id", String(res.data.tenantId));
      else if (res.data.user?.tenantId != null) localStorage.setItem("portal_tenant_id", String(res.data.user.tenantId));
    }
    return res;
  },
  studentLogin: async (payload: { admissionNumber: string; password: string }): Promise<APIResponse<any>> => {
    const res = await apiPost(portalApiRoutes.studentLogin, payload);
    if (res.success && res.data?.token) {
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user || {}));
      if (res.data.refresh_token) localStorage.setItem("refresh_token", res.data.refresh_token);
      localStorage.setItem("portal_role", "students");
      if (res.data.tenantId != null) localStorage.setItem("portal_tenant_id", String(res.data.tenantId));
      else if (res.data.user?.tenantId != null) localStorage.setItem("portal_tenant_id", String(res.data.user.tenantId));
    }
    return res;
  },
};

// ==================== PORTAL (PARENT / TEACHER / STUDENT) APIs ====================
// Uses same apiClient; X-Tenant-Id is added by apiClient when portal_tenant_id is set.
export const parentApi = {
  loadDash: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.parentDash);
  },
  loadChild: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.parendStd);
  },
  loadChildFees: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.feesIndex);
  },
  loadTotalPaid: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.totalPaid);
  },
  handlePayFee: async (paymentMeta: any): Promise<APIResponse<any>> => {
    return await apiPost(portalApiRoutes.payFees, paymentMeta);
  },
  editAccount: async (accountData: any): Promise<APIResponse<any>> => {
    return await apiPost(portalApiRoutes.editAccount, accountData);
  },
  editPassword: async (passwordData: any): Promise<APIResponse<any>> => {
    return await apiPost(portalApiRoutes.updateParentPass, passwordData);
  },
  updateImage: async (imageData: any): Promise<APIResponse<any>> => {
    return await apiPost(portalApiRoutes.updateImage, imageData);
  },
  updateChildImage: async (imageData: any): Promise<APIResponse<any>> => {
    return await apiPost(portalApiRoutes.updateChildImage, imageData);
  },
  loadAttendance: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.viewChildAttendance);
  },
  loadResults: async (params = {}): Promise<APIResponse<any>> => {
    const filtered = filterParams(params);
    return await apiGet('parent/exam-results', filtered);
  },
  loadExamsAcademisYears: async (): Promise<APIResponse<any>> => {
    return await apiGet('exams/academicYears');
  },
  generateReceiptData: async (params = {}): Promise<APIResponse<any>> => {
    const filtered = filterParams(params);
    return await apiGet('parent/receipts/generate', filtered);
  },
};

export const teacherApi = {
  loadDash: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.teacherDash);
  },
  loadClasses: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.teacherClasses, filterParams(params));
  },
  loadStudents: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.teacherStudents, filterParams(params));
  },
  loadAttendance: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.teacherAttendance, filterParams(params));
  },
  loadHomework: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.teacherHomework, filterParams(params));
  },
};

export const studentApi = {
  loadDash: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.studentDash);
  },
  loadProfile: async (): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.studentProfile);
  },
  loadAttendance: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.studentAttendance, filterParams(params));
  },
  loadGrades: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.studentGrades, filterParams(params));
  },
  loadAssignments: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.studentAssignments, filterParams(params));
  },
  loadTimetable: async (params = {}): Promise<APIResponse<any>> => {
    return await apiGet(portalApiRoutes.studentTimetable, filterParams(params));
  },
};
