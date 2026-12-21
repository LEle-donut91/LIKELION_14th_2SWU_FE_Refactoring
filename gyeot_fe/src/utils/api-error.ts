/**
 * @function getErrorData
 * @description Axios 응답 형식의 에러에서 서버 메시지와 코드를 안전하게 읽는다.
 * @param error - Axios 응답 형식의 에러 객체
 * @returns Record<string, unknown> | null
 */
const getErrorData = (error: unknown): Record<string, unknown> | null => {
  // null이거나, 객체가 아니거나, response 속성이 없는 경우 null을 반환한다.
  if (!error || typeof error !== "object" || !("response" in error))
    return null;

  // response 속성이 객체가 아니거나, data 속성이 없는 경우 null을 반환한다.
  const response = error.response;
  if (!response || typeof response !== "object" || !("data" in response))
    return null;

  // data 속성이 객체가 아닌 경우 null을 반환한다. 그 외엔 data 속성을 Record<string, unknown> 타입으로 반환한다.
  const data = response.data;
  return data && typeof data === "object"
    ? (data as Record<string, unknown>)
    : null;
};

/**
 * @function getErrorMessage
 * @description Axios 응답 형식의 에러에서 서버 메시지를 안전하게 읽어오고, 없으면 fallback 메시지를 반환한다.
 * @param error - Axios 응답 형식의 에러 객체
 * @param fallback - 에러 메시지가 없을 경우 사용할 기본 메시지
 * @returns string - 에러 메시지 또는 기본 메시지
 */
export const getErrorMessage = (
  error: unknown,
  fallback = "잠시 후 다시 시도해 주세요.",
): string => {
  // Axios 응답 형식의 에러에서 서버 메시지를 읽어온다.
  const serverMessage = getErrorData(error)?.message;

  // 서버 메시지가 문자열이고 공백이 아닌 경우 반환한다. 그렇지 않으면 fallback 메시지를 반환한다.
  if (typeof serverMessage === "string" && serverMessage.trim())
    return serverMessage;
  if (import.meta.env.DEV) console.error(error);
  return fallback;
};

// 서버 에러 코드가 문자열이면 반환하고, 아니면 null을 반환한다.
export const getErrorCode = (error: unknown): string | null => {
  const code = getErrorData(error)?.code;
  return typeof code === "string" ? code : null;
};
