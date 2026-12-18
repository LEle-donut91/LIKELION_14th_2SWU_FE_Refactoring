import type { Dispatch, ReactNode, SetStateAction } from "react";

/**
 * @interface DefaultSheetProps
 * @description 임시 선택값을 관리하는 공통 시트 컴포넌트의 속성.
 * @property isOpen - 시트 열림 여부.
 * @property onClose - 시트 닫기 함수.
 * @property title - 표시할 제목.
 * @property description - 표시할 설명.
 * @property value - 현재 입력값 또는 선택값.
 * @property onConfirm - 임시 선택값 확정 함수.
 * @property children - 임시 선택값과 갱신 함수를 받아 내용을 렌더링하는 함수.
 * @property confirmText - 확인 버튼 문구.
 * @property getIsConfirmDisabled - 확인 버튼 비활성화 여부 판단 함수.
 */
export interface DefaultSheetProps<T> {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  value: T;
  onConfirm?: (value: T) => void;
  children: (value: T, setValue: Dispatch<SetStateAction<T>>) => ReactNode;
  confirmText?: string;
  getIsConfirmDisabled?: (value: T) => boolean;
}
