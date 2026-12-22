// 상황 상태 (items[].status)
/**
 * @constant SITUATION_STATUS
 * @description 상황 상태.
 */
export const SITUATION_STATUS = {
  ACTIVE: "ACTIVE",
  ENDED: "ENDED",
} as const;

// 요청 진행 상태 (status)
/**
 * @constant REQUEST_STATE
 * @description 요청 진행 상태.
 */
export const REQUEST_STATE = {
  REQUESTED: "REQUESTED",
  ACCEPTED: "ACCEPTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  CANCELED: "CANCELED",
  EXPIRED: "EXPIRED",
} as const;

// 요청 수정 API 필드명
/**
 * @constant REQUEST_EDIT_FIELD_KEY
 * @description 요청 수정 API 필드명.
 */
export const REQUEST_EDIT_FIELD_KEY = {
  STARTS_AT: "startsAt",
} as const;

// 수정안 상태 (latestProposal.status)
/**
 * @constant PROPOSAL_STATUS
 * @description 수정안 상태.
 */
export const PROPOSAL_STATUS = {
  PENDING: "PENDING",
  ACCEPTED: "ACCEPTED",
  REJECTED: "REJECTED",
  INVALIDATED: "INVALIDATED",
} as const;

// 수정안 무효 사유 (latestProposal.invalidationReason)
/**
 * @constant PROPOSAL_INVALIDATION_REASON
 * @description 수정안 무효 사유.
 */
export const PROPOSAL_INVALIDATION_REASON = {
  DEADLINE_PASSED: "DEADLINE_PASSED",
  REQUEST_STARTED: "REQUEST_STARTED",
  ASSIGNMENT_CLOSED: "ASSIGNMENT_CLOSED",
  REQUEST_ENDED: "REQUEST_ENDED",
  REPLACED_BY_NEW_PROPOSAL: "REPLACED_BY_NEW_PROPOSAL",
  REQUESTER_WITHDRAWN: "REQUESTER_WITHDRAWN",
} as const;

// 내 응답 (myAssignment.responseStatus, 미응답이면 null)
/**
 * @constant RESPONSE_STATUS
 * @description 내 응답.
 */
export const RESPONSE_STATUS = {
  AVAILABLE: "AVAILABLE",
  UNAVAILABLE: "UNAVAILABLE",
  CHECK_LATER: "CHECK_LATER",
} as const;

// 담당자 없음 사유 (noAssigneeReason)
/**
 * @constant NO_ASSIGNEE_REASON
 * @description 담당자 없음 사유.
 */
export const NO_ASSIGNEE_REASON = {
  UNAVAILABLE: "UNAVAILABLE",
  DEADLINE_PASSED: "DEADLINE_PASSED",
  ACCEPTANCE_WITHDRAWN: "ACCEPTANCE_WITHDRAWN",
  PARTICIPANT_LEFT: "PARTICIPANT_LEFT",
  RELATIONSHIP_ENDED: "RELATIONSHIP_ENDED",
  USER_WITHDRAWN: "USER_WITHDRAWN",
} as const;

// 요청 취소 사유 (cancelReason)
/**
 * @constant CANCEL_REASON
 * @description 요청 취소 사유.
 */
export const CANCEL_REASON = {
  REQUESTER_CANCELED: "REQUESTER_CANCELED",
  ASSIGNEE_LEFT: "ASSIGNEE_LEFT",
  RELATIONSHIP_ENDED: "RELATIONSHIP_ENDED",
  SITUATION_ENDED: "SITUATION_ENDED",
  USER_WITHDRAWN: "USER_WITHDRAWN",
  RECONFIRMATION_REJECTED: "RECONFIRMATION_REJECTED",
} as const;

/**
 * @constant VIEWER_ROLE
 * @description VIEWER_ROLE 설정값.
 */
export const VIEWER_ROLE = {
  REQUESTER: "REQUESTER",
  TARGET: "TARGET",
  ASSIGNEE: "ASSIGNEE",
} as const;

/**
 * @constant ASSIGNMENT_CLOSE_REASON
 * @description ASSIGNMENT_CLOSE_REASON 설정값.
 */
export const ASSIGNMENT_CLOSE_REASON = {
  TARGET_CHANGED: "TARGET_CHANGED",
  ACCEPTANCE_WITHDRAWN: "ACCEPTANCE_WITHDRAWN",
  PARTICIPANT_LEFT: "PARTICIPANT_LEFT",
  RELATIONSHIP_ENDED: "RELATIONSHIP_ENDED",
  USER_WITHDRAWN: "USER_WITHDRAWN",
  REQUEST_ENDED: "REQUEST_ENDED",
} as const;

/**
 * @constant REQUEST_ACTION
 * @description REQUEST_ACTION 설정값.
 */
export const REQUEST_ACTION = {
  RESPOND: "RESPOND",
  WITHDRAW: "WITHDRAW",
  START: "START",
  COMPLETE: "COMPLETE",
  CANCEL: "CANCEL",
  EDIT: "EDIT",
  REASSIGN: "REASSIGN",
  ACCEPT_PROPOSAL: "ACCEPT_PROPOSAL",
  REJECT_PROPOSAL: "REJECT_PROPOSAL",
  WITHDRAW_PROPOSAL: "WITHDRAW_PROPOSAL",
  DUPLICATE: "DUPLICATE",
  VIEW_PAST_SITUATION: "VIEW_PAST_SITUATION",
} as const;

// 화면 상태 (displayStatus)
/**
 * @constant DISPLAY_STATUS
 * @description 화면 상태.
 */
export const DISPLAY_STATUS = {
  WAITING: "WAITING",
  NO_ASSIGNEE: "NO_ASSIGNEE",
  ACCEPTED: "ACCEPTED",
  IN_PROGRESS: "IN_PROGRESS",
  COMPLETED: "COMPLETED",
  CANCELED: "CANCELED",
  EXPIRED: "EXPIRED",
} as const;

// 도움 종류 (helpType)
/**
 * @constant HELP_TYPE
 * @description 도움 종류.
 */
export const HELP_TYPE = {
  HOSPITAL: "HOSPITAL",
  MEAL: "MEAL",
  GROCERY: "GROCERY",
  PET_CARE: "PET_CARE",
  CHECK_IN: "CHECK_IN",
  OTHER: "OTHER",
} as const;

// 안심카드 정보 분류 (category)
/**
 * @constant INFORMATION_CATEGORY
 * @description 안심카드 정보 분류.
 */
export const INFORMATION_CATEGORY = {
  BASIC: "BASIC",
  HEALTH: "HEALTH",
  LIFE: "LIFE",
  ADVANCE_MESSAGE: "ADVANCE_MESSAGE",
} as const;

// 전달받은 정보 - 항목 유형 (items[].informationType)
/**
 * @constant INFORMATION_TYPE
 * @description 전달받은 정보 - 항목 유형.
 */
export const INFORMATION_TYPE = {
  BIRTH_DATE: "BIRTH_DATE",
  BLOOD_TYPE: "BLOOD_TYPE",
  DISEASE: "DISEASE",
  MEDICATION: "MEDICATION",
  ALLERGY: "ALLERGY",
  CAUTION: "CAUTION",
  ADDRESS: "ADDRESS",
  ENTRY_METHOD: "ENTRY_METHOD",
  PET: "PET",
  PREFERENCE_REQUEST: "PREFERENCE_REQUEST",
  DOCUMENT_LOCATION: "DOCUMENT_LOCATION",
} as const;

// 전달받은 정보 - 볼 수 없는 이유 (unavailableReason)
/**
 * @constant UNAVAILABLE_REASON
 * @description 전달받은 정보 - 볼 수 없는 이유.
 */
export const UNAVAILABLE_REASON = {
  NOT_ACCEPTED: "NOT_ACCEPTED",
  REQUEST_COMPLETED: "REQUEST_COMPLETED",
  REQUEST_ENDED_BY_TIME: "REQUEST_ENDED_BY_TIME",
  REQUEST_CANCELED: "REQUEST_CANCELED",
  REQUEST_EXPIRED: "REQUEST_EXPIRED",
  ASSIGNMENT_CLOSED: "ASSIGNMENT_CLOSED",
  OWNER_REVOKED: "OWNER_REVOKED",
} as const;
