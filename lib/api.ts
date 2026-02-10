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
    const res = await apiPost<any>('auth/login', credentials);
    if(res.success){
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
    }
    return res;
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
    return await apiGet('eduadmin/tenants', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/tenants/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/tenants', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`eduadmin/tenants/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/tenants/${id}`, {});
  }
};

// ==================== GLOBAL USERS APIs ====================
export const globalUsersApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/users', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/users/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/users', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`eduadmin/users/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/users/${id}`, {});
  }
};

// ==================== PLANS APIs ====================
export const plansApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/plans', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/plans/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/plans', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`eduadmin/plans/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/plans/${id}`, {});
  }
};

// ==================== SUBSCRIPTIONS APIs ====================
export const subscriptionsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/subscriptions', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/subscriptions/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/subscriptions', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`eduadmin/subscriptions/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/subscriptions/${id}`, {});
  }
};

// ==================== BILLING INVOICES APIs ====================
export const invoicesApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/invoices', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/invoices/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/invoices', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`eduadmin/invoices/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/invoices/${id}`, {});
  }
};

// ==================== FEATURES APIs ====================
export const featuresApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/features', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/features/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/features', data);
  },

  update: async (id: number, data: any): Promise<APIResponse<any>> => {
    return await apiPut(`eduadmin/features/${id}`, data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/features/${id}`, {});
  }
};

// ==================== PLAN FEATURES APIs ====================
export const planFeaturesApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/plan-features', filteredParams);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/plan-features', data);
  },

  delete: async (id: number): Promise<APIResponse<any>> => {
    return await apiDelte(`eduadmin/plan-features/${id}`, {});
  }
};

// ==================== AUDIT LOGS APIs ====================
export const auditLogsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/audit-logs', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/audit-logs/${id}`);
  },

  create: async (data: any): Promise<APIResponse<any>> => {
    return await apiPost('eduadmin/audit-logs', data);
  }
};

// ==================== EMAIL LOGS APIs ====================
export const emailLogsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/email-logs', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/email-logs/${id}`);
  }
};

// ==================== SMS LOGS APIs ====================
export const smsLogsApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/sms-logs', filteredParams);
  },

  get: async (id: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/sms-logs/${id}`);
  }
};

// ==================== TENANT USAGE APIs ====================
export const tenantUsageApi = {
  list: async (params = {}): Promise<APIResponse<any>> => {
    const filteredParams = filterParams(params);
    return await apiGet('eduadmin/tenant-usage', filteredParams);
  },

  get: async (tenantId: number): Promise<APIResponse<any>> => {
    return await apiGet(`eduadmin/tenant-usage/${tenantId}`);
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