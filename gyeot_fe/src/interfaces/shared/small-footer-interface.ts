/**
 * @interface SmallFooterProps
 * @description 두 개의 하단 버튼 컴포넌트의 속성.
 * @property leftType - 왼쪽 버튼 스타일.
 * @property rightType - 오른쪽 버튼 스타일.
 * @property leftTitle - 왼쪽 버튼 문구.
 * @property rightTitle - 오른쪽 버튼 문구.
 * @property leftOnClick - 왼쪽 버튼 클릭 함수.
 * @property rightOnClick - 오른쪽 버튼 클릭 함수.
 */
export interface SmallFooterProps {
  leftType?: "primary" | "secondary" | "tertiary";
  rightType?: "primary" | "secondary" | "tertiary";
  leftTitle: string;
  rightTitle: string;
  leftOnClick?: () => void;
  rightOnClick?: () => void;
}
