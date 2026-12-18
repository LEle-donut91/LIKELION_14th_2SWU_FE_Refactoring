import type { ReactNode } from "react";

/**
 * @interface RequestSummaryProps
 * @description 요청 요약 컴포넌트의 속성.
 * @property isAfterInfo - 정보 전달 후 강조 표시 여부.
 * @property hasBeigeBorder - 베이지색 테두리 표시 여부.
 * @property title - 표시할 제목.
 * @property hasTag - 유형 태그 표시 여부.
 * @property type - 표시 유형.
 * @property infoList - 요약 정보 목록.
 * @property infoList.icon - 항목 아이콘 경로.
 * @property infoList.label - 항목 표시 문구.
 * @property infoList.value - 현재 입력값 또는 선택값.
 * @property message - 표시할 메시지.
 */
export interface RequestSummaryProps {
  isAfterInfo?: boolean;
  hasBeigeBorder?: boolean;
  title: ReactNode;
  hasTag?: boolean;
  type?: ReactNode;
  infoList?: {
    icon: string;
    label: string;
    value: ReactNode;
  }[];
  message?: ReactNode;
}
