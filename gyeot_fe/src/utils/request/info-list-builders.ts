import { getInformationSummary } from "@/utils/request/get-safety-card-info";

import type { InformationItem } from "@/interfaces/request/information-interface";

const iconDate = "/icons/iconDate.svg";
const iconLocation = "/icons/iconLocation.svg";
const iconHealthy = "/icons/iconHealthy.svg";

/**
 * @function buildScheduleItem
 * @description 요약 카드에서 표시할 일정 항목을 만든다.
 * @param label - 일정 항목 제목.
 * @param startsAt - 시작 일시.
 * @param endsAt - 종료 일시.
 * @param formatRange - 시작·종료 일시를 표시 문자열로 바꿀 함수.
 * @returns 일정 아이콘·제목·표시 문자열을 가진 요약 항목.
 */
export const buildScheduleItem = (
  label: string,
  startsAt: string | null | undefined,
  endsAt: string | null | undefined,
  formatRange: (start: string, end: string) => string,
) => ({
  icon: iconDate,
  label,
  value: startsAt && endsAt ? formatRange(startsAt, endsAt) : "",
});

/**
 * @function buildPlaceItem
 * @description 요약 카드에서 표시할 장소 항목을 만든다.
 * @param place - 장소.
 * @returns 장소 아이콘·제목·내용을 가진 요약 항목.
 */
export const buildPlaceItem = (place: string | null | undefined) => ({
  icon: iconLocation,
  label: "장소",
  value: place ?? "",
});

/**
 * @function buildInformationItem
 * @description 요약 카드에서 표시할 공개 정보 요약 항목을 만든다.
 * @param informations - 요약할 공개 정보 목록.
 * @returns 정보 아이콘·제목·요약 문자열을 가진 항목.
 */
export const buildInformationItem = (
  informations: InformationItem[] | null | undefined,
) => ({
  icon: iconHealthy,
  label: "정보",
  value: getInformationSummary(informations),
});
