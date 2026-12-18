import type { Dispatch, ReactNode, SetStateAction } from "react";

/**
 * @interface TimeSheetProps
 * @description 날짜와 시간 입력 시트 컴포넌트의 속성.
 * @property isOpen - 시트 열림 여부.
 * @property onClose - 시트 닫기 함수.
 * @property value - 현재 입력값 또는 선택값.
 * @property onConfirm - 임시 선택값 확정 함수.
 * @property children - 임시 선택값과 갱신 함수를 받아 내용을 렌더링하는 함수.
 */
export interface TimeSheetProps<T> {
  isOpen: boolean;
  onClose: () => void;
  value: T;
  onConfirm?: (value: T) => void;
  children: (value: T, setValue: Dispatch<SetStateAction<T>>) => ReactNode;
}
