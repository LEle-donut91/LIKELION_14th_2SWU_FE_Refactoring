import { endOfDay as getEndOfDay, format, startOfDay, toDate } from "date-fns";

import type { DateTimeInput } from "@/types/request/date-time-type";

/**
 * @function toDateTimeInput
 * @description 일시를 로컬 날짜·시간 입력 객체로 변환한다.
 * @param value - 변환할 값.
 * @returns DateTimeInput | null - 로컬 일시 입력값 또는 입력이 없으면 null.
 */
export const toDateTimeInput = (value: Date | string | null | undefined) => {
  if (!value) return null;

  const date = toDate(value);
  return {
    year: String(date.getFullYear()),
    month: String(date.getMonth() + 1),
    day: String(date.getDate()),
    hour: String(date.getHours()),
    minute: String(date.getMinutes()),
  };
};

/**
 * @function toDateFromInput
 * @description 완성된 날짜·시간 입력 객체를 로컬 Date로 변환하고 미완성 입력이면 null을 반환한다.
 * @param value - 변환할 값.
 * @returns Date | null - 로컬 일시 또는 미완성 입력이면 null.
 */
export const toDateFromInput = (value: DateTimeInput | null | undefined) => {
  const keys = ["year", "month", "day", "hour", "minute"];
  if (!value || !keys.every((key) => value[key] != null && value[key] !== ""))
    return null;
  return new Date(
    +value.year,
    +value.month - 1,
    +value.day,
    +value.hour,
    +value.minute,
  );
};

/**
 * @function formatLocalDateTime
 * @description 로컬 일시를 시간대 접미사 없는 ISO 문자열(YYYY-MM-DDTHH:mm:ss)로 변환한다.
 * @param value - 변환할 값.
 * @returns string - 시간대 접미사 없는 로컬 ISO 일시.
 */
export const formatLocalDateTime = (value: Date | string) =>
  format(value, "yyyy-MM-dd'T'HH:mm:ss");

/**
 * @function formatDateToLocalDayBoundary
 * @description ISO 날짜를 로컬 시작 시각 또는 마지막 밀리초로 변환한다.
 * @param value - 변환할 값.
 * @param endOfDay - 종료일 전체를 포함하는 끝 시각을 사용할지 여부.
 * @returns Date | null - 해당 날짜의 시작·끝 시각 또는 null.
 */
export const formatDateToLocalDayBoundary = (
  value: string | null | undefined,
  endOfDay = false,
) =>
  value ? (endOfDay ? getEndOfDay : startOfDay)(`${value}T00:00:00`) : null;
