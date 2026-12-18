import { create as createAxiosInstance } from "axios";

import { AUTH_API_URLS } from "@/constants/shared/api-url-constant";

import {
  clearAccessToken,
  getAccessToken,
  setAccessToken,
} from "./access-token";

import type { AxiosError, InternalAxiosRequestConfig } from "axios";

interface RetryRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}

interface CsrfResponse {
  data: { token: string };
}

interface RefreshResponse {
  data: { accessToken: string };
}

// 로컬에서는 /api 상대 경로를, 배포 시에는 환경변수의 서버 주소를 사용한다.
const baseConfig = {
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
};

export const axiosInstance = createAxiosInstance(baseConfig);

// 재발급 실패가 다시 재발급을 호출하지 않도록 인터셉터 없는 인스턴스를 사용한다.
const authClient = createAxiosInstance(baseConfig);
const NO_REFRESH_URLS: string[] = [
  AUTH_API_URLS.signup,
  AUTH_API_URLS.login,
  AUTH_API_URLS.refresh,
  AUTH_API_URLS.logout,
  AUTH_API_URLS.csrf,
];

export const getCsrfHeaders = async () => {
  const response = await authClient.get<CsrfResponse>(AUTH_API_URLS.csrf);
  return { "X-XSRF-TOKEN": response.data.data.token };
};

let refreshPromise: Promise<string> | null = null;

export const refreshAccessToken = (): Promise<string> => {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const headers = await getCsrfHeaders();
      const response = await authClient.post<RefreshResponse>(
        AUTH_API_URLS.refresh,
        null,
        { headers },
      );
      const { accessToken } = response.data.data;
      setAccessToken(accessToken);
      return accessToken;
    })().finally(() => {
      refreshPromise = null;
    });
  }
  return refreshPromise;
};

axiosInstance.interceptors.request.use((config) => {
  const accessToken = getAccessToken();
  if (accessToken) config.headers.Authorization = `Bearer ${accessToken}`;
  return config;
});

axiosInstance.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const config = error.config as RetryRequestConfig | undefined;
    const isAuthUrl = NO_REFRESH_URLS.includes(config?.url ?? "");

    if (
      error.response?.status !== 401 ||
      !config ||
      config._retry ||
      isAuthUrl
    ) {
      return Promise.reject(error);
    }

    config._retry = true;
    try {
      const accessToken = await refreshAccessToken();
      config.headers.Authorization = `Bearer ${accessToken}`;
      return axiosInstance(config);
    } catch (refreshError) {
      clearAccessToken();
      if (window.location.pathname !== "/") window.location.replace("/");
      return Promise.reject(refreshError);
    }
  },
);
