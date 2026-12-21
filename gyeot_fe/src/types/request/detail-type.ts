/**
 * @interface RequestAssignment
 * @description 요청 이력에서 대상자별 응답과 종료 상태.
 * @property closed - 대상자 요청 종료 여부.
 * @property closeReason - 대상자 요청 종료 사유.
 * @property responseStatus - 대상자 응답 상태.
 */
export interface RequestAssignment {
  closed?: boolean;
  closeReason?: string | null;
  responseStatus?: string | null;
}

/**
 * @interface RequestDetailState
 * @description 요청 상세 안내 문구 계산에 필요한 상태.
 * @property status - 요청 진행 상태.
 * @property myAssignment - 현재 사용자의 요청 배정 정보.
 * @property noAssigneeReason - 대상자가 없는 사유.
 * @property cancelReason - 요청 취소 사유.
 */
export interface RequestDetailState {
  status: string;
  myAssignment?: RequestAssignment | null;
  noAssigneeReason?: string | null;
  cancelReason?: string | null;
}

/**
 * @interface RequestNoticeFlags
 * @description 요청자 화면의 부가 안내 표시 조건.
 * @property isAssignedNoti - 배정 안내 표시 여부.
 * @property isEditInvalid - 수정 불가 안내 표시 여부.
 */
export interface RequestNoticeFlags {
  isAssignedNoti?: boolean;
  isEditInvalid?: boolean;
}

/**
 * @interface RequestNotice
 * @description 요청 상세 화면에 표시할 안내 문구.
 * @property key - 안내 문구 식별 키.
 * @property title - 표시할 제목.
 * @property information - 안내 상세 문구.
 */
export interface RequestNotice {
  key?: string;
  title: string;
  information: string;
}
