/**
 * @interface RequestEditRequestDTO
 * @description 변경한 필드만 포함하는 요청 수정 payload.
 * @property startsAt - 변경한 시작 일시.
 * @property endsAt - 변경한 종료 일시.
 * @property place - 변경한 장소.
 * @property informationIds - 공개할 정보의 식별자 목록.
 */
export interface RequestEditRequestDTO {
  startsAt?: string;
  endsAt?: string;
  place?: string | null;
  informationIds?: number[];
}
