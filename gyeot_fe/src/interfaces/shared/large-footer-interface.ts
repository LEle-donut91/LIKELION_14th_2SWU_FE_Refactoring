/**
 * @interface LargeFooterProps
 * @description 단일 하단 버튼 컴포넌트의 속성.
 * @property title - 표시할 제목.
 * @property type - 표시 유형.
 * @property onClick - 클릭 처리 함수.
 */
export interface LargeFooterProps {
  title: string;
  type?: "primary" | "secondary";
  onClick?: () => void;
}
