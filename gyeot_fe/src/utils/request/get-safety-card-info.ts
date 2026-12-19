import { isValid } from "date-fns";

import { ISO_DATE_ONLY } from "@/constants/request/date-time";
import {
  INFORMATION_CATEGORY,
  INFORMATION_TYPE,
} from "@/constants/request/enum";
import {
  RECEIVED_INFO_TITLE_RULE,
  RECEIVED_INFO_TITLE_RULE_BY_TYPE,
  RECEIVED_INFO_BADGE_TEXT,
  RECEIVED_INFO_UNAVAILABLE_MESSAGE,
  RECEIVED_INFO_DEFAULT_UNAVAILABLE_MESSAGE,
} from "@/constants/request/received-info";
import { INFORMATION_SHEET_DESCRIPTION_TEXT } from "@/constants/request/request-form";
import {
  formatMonthDay,
  formatFullKoreanDate,
} from "@/utils/shared/date-format";

import type {
  InformationItem,
  InformationSelectionOptions,
} from "@/interfaces/request/information-interface";
import type { RequestId } from "@/types/request/id-type";
import type { InformationResponseDTO } from "@/types/request/information-data";

/**
 * @function getSafetyCardInfoTitle
 * @description 정보 유형별 규칙에 따라 항목 제목과 유형명을 조합한다. (title / typeName을 유형별 규칙대로 조합, title이 없으면 typeName만)
 * @param item - 정보 항목.
 * @param item.informationType - 서버의 정보 유형 코드.
 * @param item.typeName - 정보 유형의 표시 이름.
 * @param item.title - 사용자가 작성한 항목 제목.
 * @returns string
 */
export const getSafetyCardInfoTitle = (item: InformationItem): string => {
  const { informationType, typeName, title } = item;
  const rule =
    RECEIVED_INFO_TITLE_RULE_BY_TYPE[informationType ?? ""] ??
    RECEIVED_INFO_TITLE_RULE.TITLE_FIRST;

  if (!title || rule === RECEIVED_INFO_TITLE_RULE.TYPE_ONLY)
    return typeName ?? "";
  if (rule === RECEIVED_INFO_TITLE_RULE.TITLE_ONLY) return title;
  if (rule === RECEIVED_INFO_TITLE_RULE.TYPE_FIRST)
    return `${typeName} ${title}`;
  return `${title} ${typeName}`;
};

/**
 * @function getSafetyCardInfoValue
 * @description 항목 내용을 결정해 표시한다. ("0000-00-00" 형태면 "0000년 00월 00일"로, 아니면 그대로)
 * @param informationValue - 표시할 항목 내용.
 * @returns string
 */
export const getSafetyCardInfoValue = (
  informationValue: string | null | undefined,
): string => {
  if (!informationValue || !ISO_DATE_ONLY.test(informationValue))
    return informationValue ?? "";

  // 날짜만 있는 ISO 문자열은 UTC로 해석되므로, 로컬(KST) 자정으로 맞춰서 변환
  const date = new Date(`${informationValue}T00:00:00`);
  if (!isValid(date)) return informationValue;
  const formatted = formatFullKoreanDate(date);
  return formatted.includes("NaN") ? informationValue : formatted;
};

/**
 * @function getSafetyCardBadgeText
 * @description 갱신일 또는 추가됨 배지 문구를 반환한다. (updated 우선 -> "9/20 갱신" / added만 true -> "추가됨" / 둘 다 false -> 표시 없음)
 * @param item - 정보 항목의 변경 표시 정보.
 * @param item.added - 새로 추가된 항목인지 여부.
 * @param item.updated - 갱신된 항목인지 여부. 추가 표시보다 우선한다.
 * @param item.updatedAt - 마지막 갱신 일시.
 * @returns string
 */
export const getSafetyCardBadgeText = (item: InformationItem): string => {
  const { added, updated, updatedAt } = item;
  if (updated) {
    if (!updatedAt || !isValid(new Date(updatedAt))) return "";
    return `${formatMonthDay(updatedAt)} ${RECEIVED_INFO_BADGE_TEXT.UPDATED_DATE_SUFFIX}`;
  }
  if (added) return RECEIVED_INFO_BADGE_TEXT.ADDED;
  return "";
};

/**
 * @function getSafetyCardInfoUnavailableMsg
 * @description 공개 정보 접근 종료 사유에 맞는 안내 문구를 반환한다.
 * @param unavailableReason - 접근 종료 사유.
 * @returns string
 */
export const getSafetyCardInfoUnavailableMsg = (
  unavailableReason: string | null | undefined,
): string =>
  RECEIVED_INFO_UNAVAILABLE_MESSAGE[unavailableReason ?? ""] ??
  RECEIVED_INFO_DEFAULT_UNAVAILABLE_MESSAGE;

/**
 * @function getCategoryDescription
 * @description 분류에 포함된 정보 이름과 한글 조사를 조합해 설명을 만든다. (예: "질환, 알러지가 포함되어 있어요.")
 * @param items - 해당 분류의 항목 목록.
 * @param category - 공개 정보 분류.
 * @returns string
 */
export const getCategoryDescription = (
  items: InformationItem[],
  category: string,
): string => {
  // "미리 남기는 말"은 항상 "기타 정보가 포함되어 있어요."를 출력 (안심카드 정보가 있을 때만)
  if (category === INFORMATION_CATEGORY.ADVANCE_MESSAGE && items.length > 0) {
    return "기타 정보가 포함되어 있어요.";
  }

  const names = [
    ...new Set(
      items.map((item) =>
        category === INFORMATION_CATEGORY.LIFE &&
        item.informationType === INFORMATION_TYPE.PET
          ? INFORMATION_SHEET_DESCRIPTION_TEXT.PET
          : item.typeName,
      ),
    ),
  ].join(", ");
  if (!names) return "";

  // 한글 음절은 28개 종성 단위로 반복되며, 나머지가 0이면 받침이 없다.
  const hasFinalConsonant =
    (names.charCodeAt(names.length - 1) - "가".charCodeAt(0)) % 28 !== 0;
  return `${names}${hasFinalConsonant ? "이" : "가"} 포함되어 있어요.`;
};

/**
 * @function getCategoryInformationIds
 * @description 전체 선택에서 해당 분류에 속한 항목 ID만 추출한다.
 * @param selectedIds - 현재 선택한 항목 ID 목록 -> [12, 34, 56]
 * @param items - 해당 분류의 항목 목록 (기본 정보, 건강 정보, 생활 정보, 미리 남기는 말)
 * @returns RequestId[]
 */
export const getCategoryInformationIds = (
  selectedIds: RequestId[],
  items: InformationItem[],
): RequestId[] =>
  selectedIds.filter((id) => items.some((item) => item.id === id));

/**
 * @function replaceCategoryInformationIds
 * @description 다른 분류의 선택은 유지하고 해당 분류의 선택만 교체한다. (예: 12번 체크 해제 후 14번 체크 -> 기존 선택 12, 34, 56 -> 14, 34, 56)
 * @param selectedIds - 현재 선택한 항목 ID 목록.
 * @param items - 해당 분류의 항목 목록.
 * @param nextIds - 해당 분류에서 새로 선택한 ID 목록.
 * @returns RequestId[]
 */
export const replaceCategoryInformationIds = (
  selectedIds: RequestId[],
  items: InformationItem[],
  nextIds: RequestId[],
): RequestId[] => {
  const categoryIds = items.map((item) => item.id);
  return [...selectedIds.filter((id) => !categoryIds.includes(id)), ...nextIds];
};

/**
 * @function getInformationSelectionFlags
 * @description 민감정보 포함 여부와 기본 선택 일치 여부를 계산한다.
 * @param informationOptions - 기본·민감 항목 ID를 가진 선택지.
 * @param selectedIds - 현재 선택한 항목 ID 목록.
 * @returns 민감정보 포함 여부와 기본 선택 일치 여부를 가진 객체.
 */
export const getInformationSelectionFlags = (
  informationOptions: InformationSelectionOptions | null | undefined,
  selectedIds: RequestId[],
) => {
  const { defaultIds = [], sensitiveIds = [] } = informationOptions ?? {};
  return {
    isSensitiveIncluded: sensitiveIds.some((id) => selectedIds.includes(id)),
    isDefaultChecked:
      Boolean(informationOptions) &&
      selectedIds.length === defaultIds.length &&
      defaultIds.every((id) => selectedIds.includes(id)),
  };
};

/**
 * @function getSelectedTitles
 * @description 선택한 항목의 이름을 중복 없이 쉼표로 연결한다.
 * @param checkedList - 선택한 항목 ID 목록.
 * @param dataList - 원본 항목 목록.
 * @returns string
 */
export const getSelectedTitles = (
  checkedList: RequestId[] | null | undefined,
  dataList: InformationItem[],
): string => {
  if (!checkedList || checkedList.length === 0) return "해당 없음";

  // new Set(...)은 중복된 값을 하나씩만 남기는 문법
  return [
    ...new Set(
      dataList
        .filter(
          (item) => item.id !== undefined && checkedList.includes(item.id),
        ) // 1. 선택된 항목만 남김
        .map((item) => item.label),
    ),
  ] // 2. 표시할 이름만 추출
    .join(", ");
};

/**
 * @function getInformationSummary
 * @description 정보 이름을 최대 두 개 표시하고 남은 건수를 요약한다.
 * @param informations - 요약할 공개 정보 목록.
 * @returns string
 */
export const getInformationSummary = (
  informations: InformationItem[] | null = [],
): string => {
  const items = informations ?? [];
  if (items.length === 0) return "해당 없음";
  const names = [...new Set(items.map((item) => item.name))].slice(0, 2);
  const summary = names.join(", ");

  return items.length > 2
    ? `${summary} 외 ${items.length - names.length}건`
    : summary;
};

/**
 * @function toUniqueNumberIds
 * @description 항목 ID를 중복 없는 숫자 배열로 변환한다.
 * @param ids - 변환할 ID 목록.
 * @returns number[]
 */
export const toUniqueNumberIds = (
  ids: RequestId[] | null | undefined,
): number[] => [...new Set((ids ?? []).map(Number))];

/**
 * @function flattenInformationItems
 * @description 공개 항목 응답의 분류별 항목을 하나의 배열로 합친다.
 * @param response - 분류별 공개 항목 응답.
 * @returns InformationItem[]
 */
export const flattenInformationItems = (
  response: InformationResponseDTO | null | undefined,
): InformationItem[] =>
  (response?.data?.categories ?? []).flatMap(
    (category) => category.items ?? [],
  );
