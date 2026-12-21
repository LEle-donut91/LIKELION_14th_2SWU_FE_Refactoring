import type { InternalAxiosRequestConfig } from "axios";

/**
 * @interface RetryRequestConfig
 * @description 재시도 여부를 포함하는 Axios 요청 설정.
 * @property _retry - 토큰 갱신 후 재시도 여부.
 */
export interface RetryRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
