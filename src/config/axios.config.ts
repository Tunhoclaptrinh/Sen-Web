import axios, { AxiosInstance, InternalAxiosRequestConfig, AxiosResponse, AxiosError, AxiosRequestConfig } from "axios";
import { message } from "antd";

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT || "60000"),
  headers: {
    "Content-Type": "application/json",
  },
});

export interface CustomAxiosInstance extends Omit<AxiosInstance, "get" | "put" | "post" | "delete" | "patch"> {
  get<T = any, R = T, D = any>(url: string, config?: AxiosRequestConfig<D>): Promise<R>;
  delete<T = any, R = T, D = any>(url: string, config?: AxiosRequestConfig<D>): Promise<R>;
  post<T = any, R = T, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D>): Promise<R>;
  put<T = any, R = T, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D>): Promise<R>;
  patch<T = any, R = T, D = any>(url: string, data?: D, config?: AxiosRequestConfig<D>): Promise<R>;
}

// REQUEST INTERCEPTOR
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Only pass language header for AI service
    const language = localStorage.getItem("i18nextLng") || "vi";
    if (config.headers) {
      config.headers["Accept-Language"] = language;
    }

    if (import.meta.env.DEV) {
      console.log(`[AI API ${config.method?.toUpperCase()}] ${config.url}`);
    }

    return config;
  },
  (error: AxiosError) => Promise.reject(error),
);

// RESPONSE INTERCEPTOR
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response.data,
  (error: AxiosError<any>) => {
    const { response } = error;

    if (!response) {
      message.error("Lỗi mạng khi kết nối với AI Server.");
      return Promise.reject(error);
    }

    const { status, data } = response;
    const errorMsg = data?.message || "Đã có lỗi xảy ra với AI Server";

    if (status >= 500) {
      message.error(errorMsg);
    }

    return Promise.reject({
      message: errorMsg,
      status: status,
      data: data,
    });
  },
);

export default apiClient as CustomAxiosInstance;
