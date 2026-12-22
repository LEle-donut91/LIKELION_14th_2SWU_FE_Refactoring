import type { RequestId } from "@/types/request/id-type";

/**
 * @interface RequestTargetsResponseDTO
 * @description 원본 대상 후보 조회 API의 응답.
 * @property data - 대상 후보 응답 데이터.
 * @property data.items - 후보 사용자 목록.
 * @property data.items.userId - 사용자 식별자.
 * @property data.items.name - 사용자 이름.
 * @property data.items.isGuardian - 보호자 여부.
 */
export interface RequestTargetsResponseDTO {
  data?: {
    items?: { userId: RequestId; name: string; isGuardian?: boolean }[];
  };
}

/**
 * @interface RequestTargetModel
 * @description 요청 폼에서 선택할 수 있는 대상 후보.
 * @property id - 문자열로 통일한 사용자 식별자.
 * @property userName - 사용자 이름.
 * @property isGuardian - 보호자 여부.
 */
export interface RequestTargetModel {
  id: string;
  userName: string;
  isGuardian: boolean;
}
