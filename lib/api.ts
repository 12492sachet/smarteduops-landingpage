import { apiGet, apiPost, apiPut, apiDelte } from "@/utils/apiUtils";
import { APIResponse } from "./apiTypes";

export const clearAuthData = (): void => {
  localStorage.removeItem("token");
  localStorage.removeItem("refresh_token");
  localStorage.removeItem("csrf_token");
  localStorage.removeItem("user");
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
  }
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
