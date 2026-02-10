import axios from "axios";
import FingerprintJS from "@fingerprintjs/fingerprintjs";
import { clearAuthData } from "./api";

// =======================
// Axios instance
// =======================
const apiClient = axios.create({
  baseURL: "http://192.168.1.124/delightapi/",
  headers: {
    "Content-Type": "application/json",
  },
});

// =======================
// FingerprintJS (cached)
// =======================
let cachedFingerprint: string | null = null;

const loadFingerprint = async (): Promise<string> => {
  if (cachedFingerprint) return cachedFingerprint;

  const fp = await FingerprintJS.load();
  const result = await fp.get();
  cachedFingerprint = result.visitorId;
  return cachedFingerprint;
};

// =======================
// Token refresh queue
// =======================
let isRefreshing = false;

let failedQueue: Array<{
  resolve: (value?: unknown) => void;
  reject: (error?: unknown) => void;
}> = [];

const processQueue = (error: unknown = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else {
      prom.resolve();
    }
  });
  failedQueue = [];
};

// =======================
// Request interceptor
// =======================
apiClient.interceptors.request.use(
  async (config) => {
    // Attach access token
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Tenant/school scope for portal users (multi-tenant)
    if (typeof window !== "undefined") {
      const tenantId = localStorage.getItem("portal_tenant_id");
      if (tenantId) {
        config.headers["X-Tenant-Id"] = tenantId;
      }
    }

    // Attach fingerprint
    const fingerprint = await loadFingerprint();
    config.headers["X-Fingerprint"] = fingerprint;

    // ✅ SAFE Content-Type handling (Axios v1 + TS strict)
    const contentType = config.headers?.["Content-Type"];

    if (typeof contentType !== "string" || !contentType.includes("multipart")) {
      config.headers["Content-Type"] = "application/json";
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// =======================
// Response interceptor
// =======================
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config as any;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then(() => apiClient(originalRequest))
          .catch((err) => Promise.reject(err));
      }

      const refreshToken = localStorage.getItem("refresh_token");
      const portalRole =
        typeof window !== "undefined"
          ? localStorage.getItem("portal_role")
          : null;
      if (!refreshToken) {
        clearAuthData();
        redirectToLogin(portalRole || undefined);
        return Promise.reject(error);
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const fingerprint = await loadFingerprint();

        const refreshResponse = await axios.post(
          "https://api.lads.sc.ke/",
          { refresh_token: refreshToken },
          {
            headers: {
              "X-Fingerprint": fingerprint,
              "Content-Type": "application/json",
            },
          }
        );

        const newToken = refreshResponse.data?.data?.token;
        if (!newToken) {
          throw new Error("No token returned from refresh endpoint");
        }

        // Save new token
        localStorage.setItem("token", newToken);

        apiClient.defaults.headers.Authorization = `Bearer ${newToken}`;
        originalRequest.headers.Authorization = `Bearer ${newToken}`;

        processQueue(null);
        isRefreshing = false;

        return apiClient(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError);
        isRefreshing = false;
        clearAuthData();
        const portalRole =
          typeof window !== "undefined"
            ? localStorage.getItem("portal_role")
            : null;
        redirectToLogin(portalRole || undefined);
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// =======================
// Redirect helper
// =======================
function redirectToLogin(portalRole?: string | null) {
  if (portalRole) {
    window.location.href =
      "/portal/login?role=" + encodeURIComponent(portalRole);
  } else {
    window.location.href = "/admin/login";
  }
  clearAuthData();
}

export default apiClient;
