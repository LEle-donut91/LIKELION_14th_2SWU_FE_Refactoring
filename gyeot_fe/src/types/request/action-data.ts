import type { RESPONSE_STATUS } from "@/constants/request/enum";

/**
 * @interface RequestActionResponseDTO
 * @description 요청 상세의 변경 API가 반환하는 성공 응답.
 * @property message - 서버의 성공 안내 문구. 안내가 없으면 null 또는 생략된다.
 * @property data - 변경 결과의 부가 데이터.
 */
export interface RequestActionResponseDTO {
  message?: string | null;
  data?: unknown;
}

/**
 * @interface RequestResponseRequestDTO
 * @description 대상자가 요청을 보류·거절·수락할 때 전송하는 데이터.
 * @property response - 서버 명세의 응답 상태 코드.
 */
export interface RequestResponseRequestDTO {
  response: (typeof RESPONSE_STATUS)[keyof typeof RESPONSE_STATUS];
}
