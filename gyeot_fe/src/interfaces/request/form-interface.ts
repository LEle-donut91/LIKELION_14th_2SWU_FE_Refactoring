import type { DateTimeInput } from "@/types/request/date-time-type";
import type { RequestId } from "@/types/request/id-type";

/**
 * @interface RequestForm
 * @description 요청 작성·수정·다시 부탁하기에서 공유하는 입력값.
 * @property situationId - 선택한 상황의 식별자.
 * @property situationStartDate - 상황 시작일.
 * @property situationEndDate - 상황 종료일.
 * @property userId - 선택한 사용자의 식별자.
 * @property userName - 사용자 이름.
 * @property isGuardian - 보호자 여부.
 * @property helpType - 도움 유형.
 * @property startDateTime - 도움 시작 일시 입력값.
 * @property endDateTime - 도움 종료 일시 입력값.
 * @property location - 도움을 받을 장소.
 * @property content - 요청 내용.
 * @property informationIds - 공개할 정보의 식별자 목록.
 * @property dueDate - 응답 기한 입력값.
 */
export interface RequestForm {
  situationId: RequestId | null;
  situationStartDate: string | null;
  situationEndDate: string | null;
  userId: RequestId | null;
  userName: string | null;
  isGuardian: boolean | null;
  helpType: string | null;
  startDateTime: DateTimeInput | null;
  endDateTime: DateTimeInput | null;
  location: string | null;
  content: string | null;
  informationIds: RequestId[];
  dueDate: DateTimeInput | null;
}

/**
 * @interface RequestEditChanges
 * @description 변경한 필드만 포함하는 요청 수정 payload.
 * @property startsAt - 변경한 시작 일시.
 * @property endsAt - 변경한 종료 일시.
 * @property place - 변경한 장소.
 * @property informationIds - 공개할 정보의 식별자 목록.
 */
export interface RequestEditChanges {
  startsAt?: string;
  endsAt?: string;
  place?: string | null;
  informationIds?: number[];
}
