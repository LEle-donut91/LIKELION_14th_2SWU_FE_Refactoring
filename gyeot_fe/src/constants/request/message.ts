/**
 * @constant DUEDATE_FIXED_MESSAGE
 * @description 응답기한이 시작 시간까지로 보정됐을 때의 안내 문구.
 */
export const DUEDATE_FIXED_MESSAGE = "응답 기한은 시작 시간까지입니다.";

/**
 * @constant REQUEST_DEADLINE_MESSAGE
 * @description 응답기한이 시작 시간을 넘는 경우의 안내 문구.
 */
export const REQUEST_DEADLINE_MESSAGE = {
  EXCEEDS_START: "응답 기한은 시작 시간을 넘을 수 없어요.",
};

// 요청 폼 입력 시 - 선행 조건 관련 토스트 메시지
/**
 * @constant REQUEST_PREREQUISITE_TOAST_MESSAGE
 * @description 요청 폼 입력 시 - 선행 조건 관련 토스트 메시지.
 */
export const REQUEST_PREREQUISITE_TOAST_MESSAGE = {
  SITUATION_REQUIRED: "상황을 먼저 선택해 주세요.",
  HELP_TYPE_REQUIRED: "도움 종류를 먼저 선택해 주세요.",
};

// 시작까지 1시간 미만일 때 응답 기한 고정 문구
/**
 * @constant FIXED_DUE_DATE_TOAST_MESSAGE
 * @description 시작까지 1시간 미만일 때 응답 기한 고정 문구.
 */
export const FIXED_DUE_DATE_TOAST_MESSAGE =
  "시작까지 1시간 미만이라 응답 기한은 시작 시간까지로 고정돼요";

// 시작 시간이 이미 지난 경우 문구
/**
 * @constant START_PASSED_TOAST_MESSAGE
 * @description 시작 시간이 이미 지난 경우 문구.
 */
export const START_PASSED_TOAST_MESSAGE =
  "시작 시간이 지나서 다시 부탁하기를 보낼 수 없어요.";

// 수정 요청 시 변경된 필드가 하나도 없는 경우 문구
/**
 * @constant NO_CHANGE_TOAST_MESSAGE
 * @description 수정 요청 시 변경된 필드가 하나도 없는 경우 문구.
 */
export const NO_CHANGE_TOAST_MESSAGE = "바뀐 내용이 없습니다.";
