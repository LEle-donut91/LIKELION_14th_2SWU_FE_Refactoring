import {
  differenceInCalendarDays,
  differenceInMinutes,
  format,
  isSameDay,
} from "date-fns";
import { ko } from "date-fns/locale";

import type { DateValue } from "@/types/shared/date-value-type";

// 홈 화면 날짜/시간 표시용 유틸리티
// 모든 함수는 Date 객체 또는 ISO 문자열을 받는다.

// 기존 ISO 문자열의 시간대 해석을 유지한다.
const toDate = (value: DateValue) =>
  value instanceof Date ? value : new Date(value);

// 2000년 03월 15일 (월/일 2자리 패딩)
export const formatFullKoreanDate = (value: DateValue) => {
  return format(toDate(value), "yyyy년 MM월 dd일");
};

// 9/20 (요일·시각 제거)
export const formatMonthDay = (value: DateValue) => {
  return format(toDate(value), "M/d");
};

// 9/28(월)
export const formatDate = (value: DateValue) => {
  return format(toDate(value), "M/d(eee)", { locale: ko });
};

// 10/1(목) 22:00
export const formatDateTime = (value: DateValue) => {
  return format(toDate(value), "M/d(eee) HH:mm", { locale: ko });
};

// 10/2 18:00 (요일 제거)
export const formatShortDateTime = (value: DateValue) => {
  return format(toDate(value), "M/d HH:mm");
};

// 10/02 18:00 (월/일 2자리 패딩 + 요일 제거)
export const formatPaddedShortDateTime = (value: DateValue) => {
  return format(toDate(value), "MM/dd HH:mm");
};

// 9/28(월) - 10/10(토)
export const formatDateRange = (startValue: DateValue, endValue: DateValue) =>
  `${formatDate(startValue)} - ${formatDate(endValue)}`;

// 같은 날: 10/1(목) 14:00 - 17:00
// 다른 날: 10/1(목) 14:00 - 10/2(금) 17:00
export const formatCompactDateTimeRange = (
  startValue: DateValue,
  endValue: DateValue,
) => {
  const end = toDate(endValue);
  const endText = isSameDay(toDate(startValue), end)
    ? format(end, "HH:mm")
    : formatDateTime(end);

  return `${formatDateTime(startValue)} - ${endText}`;
};

// 9/22 14:00 - 9/22 17:00 (요일 제거)
export const formatShortDateTimeRange = (
  startValue: DateValue,
  endValue: DateValue,
) => {
  return `${formatShortDateTime(startValue)} - ${formatShortDateTime(endValue)}`;
};

// D-9 / D-day / D+1
export const getDdayText = (
  endValue: DateValue,
  baseValue: DateValue = new Date(),
) => {
  const diffDays = differenceInCalendarDays(
    toDate(endValue),
    toDate(baseValue),
  );
  if (diffDays === 0) return "D-day";
  return diffDays > 0 ? `D-${diffDays}` : `D+${Math.abs(diffDays)}`;
};

// 기간 경과율(0~100)
export const getProgressRate = (
  startValue: DateValue,
  endValue: DateValue,
  baseValue: DateValue = new Date(),
) => {
  const start = toDate(startValue);
  const totalDays = differenceInCalendarDays(toDate(endValue), start);

  if (totalDays <= 0) return 100;

  const elapsedDays = differenceInCalendarDays(toDate(baseValue), start);
  const rate = (elapsedDays / totalDays) * 100;
  return Math.min(100, Math.max(0, Math.round(rate)));
};

// 응답 기한까지 남은 시간: 3일 2시간 남음 / 4시간 3분 남음 / 12분 남음
export const getRemainingText = (
  deadlineValue: DateValue,
  baseValue: DateValue = new Date(),
) => {
  const diffMinutes = differenceInMinutes(
    toDate(deadlineValue),
    toDate(baseValue),
    {
      roundingMethod: "floor",
    },
  );

  if (diffMinutes <= 0) return "기한 만료";

  const days = Math.floor(diffMinutes / (60 * 24));
  const hours = Math.floor((diffMinutes % (60 * 24)) / 60);
  const minutes = diffMinutes % 60;

  if (days > 0) return `${days}일 ${hours}시간 남음`;
  if (hours > 0) return `${hours}시간 ${minutes}분 남음`;
  return `${minutes}분 남음`;
};
