/*
아래 사항은 페이지 컴포넌트에서 검증
1. 응답 기한 미입력 시(""일 ""시간 ""분으로 전부 빈 값 입력) -> 기본 응답 기한인 24시간을 저장
2. 합계가 0시간 0분 0초면 (전부 0을 임의로 입력한 경우) -> 기본 응답 기한인 24시간을 저장
*/

import { addMinutes } from "date-fns";

import {
  DUE_DATE_KEYS,
  DATE_TIME_MAX_LIMITS,
  DATE_TIME_MIN_LIMITS,
  DUE_DATE_MAX_LIMITS,
  DUE_DATE_MIN_LIMITS,
} from "@/constants/request/date-time";
import { REQUEST_EDIT_FIELD_KEY } from "@/constants/request/enum";
import {
  REQUEST_PREREQUISITE_TOAST_MESSAGE,
  START_PASSED_TOAST_MESSAGE,
  NO_CHANGE_TOAST_MESSAGE,
} from "@/constants/request/message";
import { REQUEST_FORM_FIELD_KEY } from "@/constants/request/request-form";
import {
  DUE_DATE_MAX_MINUTES,
  DUE_DATE_MIN_MINUTES,
  START_MIN_LEAD_MINUTES,
} from "@/constants/request/time";
import {
  formatDateToLocalDayBoundary,
  toDateFromInput,
} from "@/utils/request/date-time-format";
import { toMinutes } from "@/utils/request/due-date-format";
import { getEditChanges } from "@/utils/request/get-edit-changes";

import type { RequestForm } from "@/interfaces/request/form-interface";
import type { DateTimeInput } from "@/types/request/date-time-type";
import type { RequestErrors } from "@/types/request/form-type";

/**
 * @function getValidatedNumericValue
 * @description 입력값에서 숫자만 남기고 필드의 허용 범위를 벗어나면 빈 문자열을 반환한다.
 * @param key - 입력 필드 이름.
 * @param rawValue - 사용자가 입력한 문자열.
 * @returns string
 */
export const getValidatedNumericValue = (
  key: string,
  rawValue: string,
): string => {
  const val = rawValue.replace(/[^0-9]/g, ""); // 숫자만 입력 가능
  if (val === "") return "";

  const num = parseInt(val, 10);

  // 최소값 미만 또는 최대값 초과 시 "" 반환
  const minLimit = DUE_DATE_MIN_LIMITS[key] ?? DATE_TIME_MIN_LIMITS[key];
  const maxLimit = DUE_DATE_MAX_LIMITS[key] ?? DATE_TIME_MAX_LIMITS[key];
  if (
    (minLimit !== undefined && num < minLimit) ||
    (maxLimit !== undefined && num > maxLimit)
  )
    return "";

  return String(num);
};

/**
 * @function isDueDateEntered
 * @description 응답기한에 입력한 필드가 있는지 확인한다. 문자열 0도 입력으로 취급한다.
 * @param d - d 값.
 * @returns boolean
 */
export const isDueDateEntered = (
  d: DateTimeInput | null | undefined,
): boolean => DUE_DATE_KEYS.some((k) => d?.[k] != null && d?.[k] !== "");

/**
 * @function isReadOnly
 * @description 상황·도움 종류를 선택하기 전인지 확인한다.
 * @param form - 현재 요청 입력값.
 * @returns boolean
 */
export const isReadOnly = (form: RequestForm): boolean =>
  !(
    form[REQUEST_FORM_FIELD_KEY.SITUATION_ID] &&
    form[REQUEST_FORM_FIELD_KEY.HELP_TYPE]
  );

/**
 * @function isPrerequisiteEnsured
 * @description 선행 선택을 확인하고 누락된 항목이 있으면 안내 토스트를 호출한다.
 * @param form - 현재 요청 입력값.
 * @param showToast - 안내 토스트를 표시할 함수.
 * @returns boolean
 */
export const isPrerequisiteEnsured = (
  form: RequestForm,
  showToast: (message: string) => void,
): boolean => {
  if (!form[REQUEST_FORM_FIELD_KEY.SITUATION_ID]) {
    showToast(REQUEST_PREREQUISITE_TOAST_MESSAGE.SITUATION_REQUIRED);
    return false;
  }

  if (!form[REQUEST_FORM_FIELD_KEY.HELP_TYPE]) {
    showToast(REQUEST_PREREQUISITE_TOAST_MESSAGE.HELP_TYPE_REQUIRED);
    return false;
  }

  return true;
};

/**
 * @function requestValidateInput
 * @description 요청 작성 폼의 필수값·일정·상황 기간·응답기한을 검사한다.
 * @param form - 현재 요청 입력값.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @returns { errors: RequestErrors; form: RequestForm; message: null }
 */
export const requestValidateInput = (
  form: RequestForm,
  now: Date,
): { errors: RequestErrors; form: RequestForm; message: null } => {
  const errors: RequestErrors = {};
  const start = toDateFromInput(form.startDateTime); // 시작 시간
  const end = toDateFromInput(form.endDateTime); // 종료 시간

  // 1. 상황
  if (!form.situationId) errors.situationId = "상황을 선택해 주세요.";

  // 2. 도움 종류
  if (!form.helpType) errors.helpType = "도움 종류를 선택해 주세요.";

  // 3. 시작 일시
  validateStartDateTime(start, now, errors);

  // 4. 종료 일시
  validateEndDateTime(start, end, errors);

  // 5. 시작 & 종료 일시
  validateSituationPeriod(form, errors);

  // 6. 장소
  if (!form.location?.trim()) errors.location = "장소를 입력해 주세요.";

  // 7. 요청 대상
  if (!form.userId) errors.userId = "요청 대상을 선택해 주세요.";

  // 8. 응답 기한 - 1) 최소 기한 미달, 2) 최대 기한 초과
  validateDueDateRange(form.dueDate, errors);

  // errors: 이동 차단용 문구 / form: 저장할 값 / message: 이동을 허용하는 안내 문구.
  return { errors, form, message: null };
};

/**
 * @function editValidateInput
 * @description 수정 폼을 검사한다. 시작 일시의 여유 시간은 시작 일시가 바뀐 경우에만 검사한다.
 * @param form - 현재 요청 입력값.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @param before - 수정 전 비교 기준 입력값.
 * @returns RequestErrors
 */
export const editValidateInput = (
  form: RequestForm,
  now: Date,
  before: RequestForm,
): RequestErrors => {
  const errors: RequestErrors = {};
  // before는 최근 수정안의 after 값, 수정안이 없으면 원래 요청 값이다.
  // 현재 입력값과 비교해 실제로 달라진 필드만 가져온다.
  const changes = getEditChanges(form, before);
  const start = toDateFromInput(form.startDateTime);
  const end = toDateFromInput(form.endDateTime);

  // 1. 시작 일시
  validateStartDateTime(
    start,
    now,
    errors,
    Object.hasOwn(changes, REQUEST_EDIT_FIELD_KEY.STARTS_AT),
  );

  // 2. 종료 일시
  validateEndDateTime(start, end, errors);

  // 3. 장소
  if (!form.location?.trim()) errors.location = "장소를 입력해 주세요.";

  // 4. 시작 & 종료 일시
  validateSituationPeriod(form, errors);

  // 5. 기타
  // 다른 입력 오류가 없고, 일정·장소·공개 항목 모두 변경하지 않았으면 이동을 막는다.
  // 공개 항목만 변경해도 changes에 informationIds가 있으므로 이 조건에 해당하지 않는다.
  if (Object.keys(errors).length === 0 && Object.keys(changes).length === 0) {
    errors.noChanges = NO_CHANGE_TOAST_MESSAGE;
  }
  return errors;
};

/**
 * @function askAgainValidateInput
 * @description 다시 부탁하기 폼을 검사하고 기한이 고정되면 null로 반영한다.
 * @param form - 현재 요청 입력값.
 * @param isDueDateFixed - 응답기한이 시작 시간까지로 고정됐는지 여부.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @returns { errors: RequestErrors; form: RequestForm; message: null }
 */
export const askAgainValidateInput = (
  form: RequestForm,
  isDueDateFixed: boolean,
  now = new Date(),
): { errors: RequestErrors; form: RequestForm; message: null } => {
  const errors: RequestErrors = {};
  const start = toDateFromInput(form.startDateTime);

  // 1. 시작 시간
  if (start && start <= now) {
    errors.startDateTime = START_PASSED_TOAST_MESSAGE;
    return { errors, form, message: null };
  }
  // 2. 새 요청 대상
  if (!form.userId) errors.userId = "요청 대상을 선택해 주세요.";

  // 3. 응답 기한
  // 3.1 시작까지 남은 시간이 1시간 이상인 경우
  if (!isDueDateFixed) {
    // 1) 최소 기한 미달, 2) 최대 기한 초과
    validateDueDateRange(form.dueDate, errors);

    // errors: 이동 차단용 문구 / form: 저장할 값 / message: 이동을 허용하는 안내 문구.
    return { errors, form, message: null };
  }
  // 3.2 시작까지 남은 시간이 1시간 미만인 경우
  return { errors, form: { ...form, dueDate: null }, message: null };
};

/**
 * @function validateStartDateTime
 * @description 시작 일시 누락과 현재 시각에 최소 여유 시간을 더한 경계 충족 여부를 검사한다.
 * @param start - 입력한 시작 일시.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @param errors - 필드별 오류를 기록할 객체.
 * @param checkLead - 현재 시각 대비 시작 여유 시간을 검사할지 여부.
 * @returns void
 */
const validateStartDateTime = (
  start: Date | null,
  now: Date,
  errors: RequestErrors,
  checkLead = true,
): void => {
  if (!start) {
    errors.startDateTime = "시작 일시를 모두 입력해 주세요.";
  } else if (checkLead) {
    if (start <= now) {
      errors.startDateTime = "이미 지난 시간은 시작 시간으로 설정할 수 없어요.";
    } else if (start < addMinutes(now, START_MIN_LEAD_MINUTES)) {
      errors.startDateTime =
        "시작 시간은 지금으로부터 최소 1시간 이후여야 해요.";
    }
  }
};

/**
 * @function validateEndDateTime
 * @description 종료 일시 누락과 시작 일시 이후인지 검사한다.
 * @param start - 입력한 시작 일시.
 * @param end - 입력한 종료 일시.
 * @param errors - 필드별 오류를 기록할 객체.
 * @returns void
 */
const validateEndDateTime = (
  start: Date | null,
  end: Date | null,
  errors: RequestErrors,
): void => {
  if (!end) {
    errors.endDateTime = "종료 일시를 모두 입력해 주세요.";
  } else if (start && end <= start) {
    errors.endDateTime = "종료 시간은 시작 시간 이후로 정해 주세요.";
  }
};

/**
 * @function validateDueDateRange
 * @description 입력된 응답기한이 최소 1시간·최대 3일 범위인지 검사한다.
 * @param dueDate - 일·시간·분 입력값. null은 시작 시간까지를 의미한다.
 * @param errors - 필드별 오류를 기록할 객체.
 * @returns void
 */
const validateDueDateRange = (
  dueDate: DateTimeInput | null,
  errors: RequestErrors,
): void => {
  if (dueDate !== null && isDueDateEntered(dueDate)) {
    const minutes = toMinutes(dueDate);
    if (minutes < DUE_DATE_MIN_MINUTES) {
      // 1) 최소 기한 미달
      errors.dueDate = "응답 기한은 최소 1시간 이상이어야 해요.";
    } else if (minutes > DUE_DATE_MAX_MINUTES) {
      // 2) 최대 기한 초과
      errors.dueDate = "응답 기한은 최대 3일까지 설정할 수 있어요.";
    }
  }
};

/**
 * @function validateSituationPeriod
 * @description 기존 오류를 유지하며 시작·종료 일시가 상황 기간 안에 있는지 검사한다.
 * @param form - 현재 요청 입력값.
 * @param errors - 필드별 오류를 기록할 객체.
 * @returns void
 */
const validateSituationPeriod = (
  form: RequestForm,
  errors: RequestErrors,
): void => {
  const situationStart = form.situationStartDate?.includes("T")
    ? new Date(form.situationStartDate)
    : formatDateToLocalDayBoundary(form.situationStartDate);
  const situationEnd = form.situationEndDate?.includes("T")
    ? new Date(form.situationEndDate)
    : formatDateToLocalDayBoundary(form.situationEndDate, true);
  for (const field of ["startDateTime", "endDateTime"] as const) {
    const date = toDateFromInput(form[field]);
    if (
      !errors[field] &&
      date &&
      ((situationStart && date < situationStart) ||
        (situationEnd && date > situationEnd))
    ) {
      errors[field] = "시작·종료 일시는 상황 기간 안에 있어야 해요.";
    }
  }
};
