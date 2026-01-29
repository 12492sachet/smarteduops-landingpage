import apiClient from "@/lib/apiClient";
import { APIResponse } from "@/lib/apiTypes";

export const apiGet = async <T>(url: string, params = {}): Promise<APIResponse<T>> => {
  try {
    const res = await apiClient.get(url, { params });
    return res.data;
  } catch (error: any) {
    return handleApiError(error);
  }
};

export const apiPost = async <T>(url: string, data: any): Promise<APIResponse<T>> => {
  try {
    const res = await apiClient.post(url, data);
    return res.data;
  } catch (error: any) {
    return handleApiError(error);
  }
};

export const apiPut = async <T>(url: string, data: any): Promise<APIResponse<T>> => {
  try {
    const res = await apiClient.put(url, data);
    return res.data;
  } catch (error: any) {
    return handleApiError(error);
  }
};

export const apiDelte = async <T>(url: string, data: any): Promise<APIResponse<T>> => {
  try {
    const res = await apiClient.delete(url, data);
    return res.data;
  } catch (error: any) {
    return handleApiError(error);
  }
};

export const handleApiError = (error: any): APIResponse => {
  const message = error.response?.data?.message || error.message || "An unknown error occurred";
  return {
    success: false,
    message,
    code: error.response?.status,
    data: error.response?.data?.data || null,
  };
};