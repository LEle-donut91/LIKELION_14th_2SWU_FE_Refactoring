import type { ChangeEventHandler, FocusEventHandler } from "react";

/**
 * @interface InputSectionProps
 * @description 공통 입력 영역 컴포넌트의 속성.
 * @property title - 표시할 제목.
 * @property isRequired - 필수 입력 표시 여부.
 * @property size - 입력 영역 크기.
 * @property value - 현재 입력값 또는 선택값.
 * @property onChange - 입력값 변경 함수.
 * @property onFocus - 포커스 처리 함수.
 * @property readOnly - 읽기 전용 여부.
 * @property placeholder - 빈 입력 영역에 표시할 문구.
 * @property maxLength - 최대 입력 문자 수.
 */
export interface InputSectionProps {
  title: string;
  isRequired?: boolean;
  size?: "large" | "small";
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onFocus?: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  readOnly?: boolean;
  placeholder?: string;
  maxLength?: number;
}
