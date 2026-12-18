/**
 * @interface SelectSectionProps
 * @description 선택 시트를 여는 공통 영역 컴포넌트의 속성.
 * @property title - 표시할 제목.
 * @property isRequired - 필수 입력 표시 여부.
 * @property text - 선택값 표시 문구.
 * @property width - 선택 영역 너비.
 * @property onClick - 클릭 처리 함수.
 * @property isSelected - 선택 상태 직접 지정값. 생략하면 표시 문구로 판단한다.
 */
export interface SelectSectionProps {
  title: string;
  isRequired?: boolean;
  text?: string;
  width?: "large" | "small";
  onClick?: () => void;
  isSelected?: boolean;
}
