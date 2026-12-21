import type { RequestId } from "@/types/request/id-type";

/**
 * @interface RequestUser
 * @description 요청 대상자를 선택할 때 사용하는 사용자 정보.
 * @property id - 사용자의 식별자.
 * @property userName - 사용자 이름.
 * @property isGuardian - 해당 사용자가 보호자인지 여부.
 */
export interface RequestUser {
  id: RequestId;
  userName?: string;
  isGuardian?: boolean;
}

/**
 * @interface RequestSituation
 * @description 요청에 연결할 상황을 선택할 때 사용하는 상황 정보.
 * @property id - 상황의 식별자.
 * @property title - 상황 제목.
 * @property startDate - 상황 시작일.
 * @property endDate - 상황 종료일.
 */
export interface RequestSituation {
  id: RequestId;
  title?: string;
  startDate?: string | null;
  endDate?: string | null;
}
