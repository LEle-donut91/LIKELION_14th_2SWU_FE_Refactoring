/**
 * @typedef CsrfResponseDTO
 * @description CSRF 토큰 발급 API 응답.
 * @property data - 서버 응답 데이터.
 * @property data.token - 발급한 CSRF 토큰.
 */
export type CsrfResponseDTO = {
  data: { token: string };
};

/**
 * @typedef RefreshResponseDTO
 * @description 액세스 토큰 갱신 API 응답.
 * @property data - 서버 응답 데이터.
 * @property data.accessToken - 갱신한 액세스 토큰.
 */
export type RefreshResponseDTO = {
  data: { accessToken: string };
};
