/**
 * @interface CsrfResponse
 * @description CSRF 토큰 발급 API 응답.
 * @property data - 서버 응답 데이터.
 * @property data.token - 발급한 CSRF 토큰.
 */
export interface CsrfResponse {
  data: { token: string };
}

/**
 * @interface RefreshResponse
 * @description 액세스 토큰 갱신 API 응답.
 * @property data - 서버 응답 데이터.
 * @property data.accessToken - 갱신한 액세스 토큰.
 */
export interface RefreshResponse {
  data: { accessToken: string };
}
