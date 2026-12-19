import { addMinutes, differenceInMilliseconds, subMinutes } from "date-fns";

import { INITIAL_FORM } from "@/constants/request/initial-form";
import { DUEDATE_FIXED_MESSAGE } from "@/constants/request/message";
import {
  DUE_DATE_DEFAULT_MINUTES,
  DUE_DATE_MIN_MINUTES,
  DUE_DATE_MAX_MINUTES,
  START_MIN_LEAD_MINUTES,
} from "@/constants/request/time";
import { toDateFromInput } from "@/utils/request/date-time-format";

import type { DateTimeInput } from "@/types/request/date-time-type";

/**
 * @function getInitialDueDateForStart
 * @description 시작 일시가 현재부터 기본 응답기한 이내인지 비교해 응답기한과 안내 문구를 계산한다.
 * @param startDateTime - 시작 일시 입력 객체.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @returns 저장할 dueDate와 선택적 안내 message를 가진 객체.
 */
export const getInitialDueDateForStart = (
  startDateTime: DateTimeInput | null,
  now = new Date(),
) => {
  /**
   * @constant start
   * @description 입력값에서 변환한 시작 일시.
   */
  const start = toDateFromInput(startDateTime);
  if (start && start < addMinutes(now, DUE_DATE_DEFAULT_MINUTES)) {
    return { dueDate: null, message: DUEDATE_FIXED_MESSAGE };
  }
  return { dueDate: { ...INITIAL_FORM.dueDate }, message: null };
};

/**
 * @function getDueDateForStart
 * @description 현재 시각에 선택한 응답기한을 더한 일시가 시작 시간을 넘으면 시작 시간까지로 보정한다.
 * @param startDateTime - 시작 일시 입력 객체.
 * @param dueDate - 일·시간·분 입력값. null은 시작 시간까지를 의미한다.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @returns 보정된 dueDate와 선택적 안내 message를 가진 객체.
 */
export const getDueDateForStart = (
  startDateTime: DateTimeInput | null,
  dueDate: DateTimeInput | null,
  now = new Date(),
) => {
  const start = toDateFromInput(startDateTime);
  // 시작 일시가 미완성이면 비교하지 않는다. 이미 null이면 중복 안내 없이 그대로 둔다.
  if (!start || dueDate === null) return { dueDate, message: null };

  const minutes = toMinutes(dueDate);

  // 최소 기한 미달 (< 1시간)과 최대 기한 초과 (> 3일)는 값을 유지
  // -> '다음' 버튼에서 최소·최대 기한 오류를 확인할 수 있게 한다.
  if (minutes < DUE_DATE_MIN_MINUTES || minutes > DUE_DATE_MAX_MINUTES) {
    return { dueDate, message: null };
  }

  // 시작까지 24시간 미만이어도 사용자가 입력한 유효한 기한은 유지한다.
  if (addMinutes(now, minutes) > start) {
    // 값을 null로 설정, "응답 기한은 시작 시간까지입니다." 토스트 메시지
    return { dueDate: null, message: DUEDATE_FIXED_MESSAGE };
  }

  // 시작 시간을 초과하지 않으면 입력한 응답 기한을 유지한다.
  return { dueDate, message: null };
};

/**
 * @function toMinutes
 * @description 응답기한의 일·시간·분을 총 분으로 환산한다.
 * @param d - d 값.
 * @returns number - 입력한 응답기한의 총 분.
 */
export const toMinutes = (d: DateTimeInput | null | undefined) =>
  (parseInt(d?.days ?? "", 10) || 0) * 24 * 60 +
  (parseInt(d?.hours ?? "", 10) || 0) * 60 +
  (parseInt(d?.minutes ?? "", 10) || 0);

/**
 * @function getMsUntilStartLeadTooShort
 * @description 시작까지 남은 시간이 1시간 미만이 되는 시점까지 남은 밀리초를 계산한다. (시작 일시가 불완전하면 null, 이미 1시간 미만이면 음수)
 * @param startDateTime - 시작 일시 입력 객체.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @returns number | null - 경계까지의 밀리초. 입력이 미완성이면 null.
 */
const getMsUntilStartLeadTooShort = (
  startDateTime: DateTimeInput | null,
  now = new Date(),
) => {
  /**
   * @constant start
   * @description 입력값에서 변환한 시작 일시.
   */
  const start = toDateFromInput(startDateTime);
  return start
    ? differenceInMilliseconds(subMinutes(start, START_MIN_LEAD_MINUTES), now)
    : null;
};

/**
 * @function isDueDateFixed
 * @description 시작까지 남은 시간이 1시간 미만인지 확인한다. (응답 기한 고정 여부 - 고정된 경우 true)
 * @param startDateTime - 시작 일시 입력 객체.
 * @param now - 계산·검증 기준 시각. 기본값은 현재 시각.
 * @returns boolean - 시작까지 1시간 미만이면 true.
 */
export const isDueDateFixed = (
  startDateTime: DateTimeInput | null,
  now = new Date(),
) => {
  const remaining = getMsUntilStartLeadTooShort(startDateTime, now);
  return remaining !== null && remaining < 0;
};
