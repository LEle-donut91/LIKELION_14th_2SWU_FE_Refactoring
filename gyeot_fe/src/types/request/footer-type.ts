/**
 * @interface FooterConfig
 * @description 서버가 허용한 동작에 따라 구성하는 하단 버튼 설정.
 * @property size - 하단 버튼 크기.
 * @property title - 표시할 제목.
 * @property type - 버튼 스타일 유형.
 * @property action - 버튼 실행 동작.
 * @property leftTitle - 왼쪽 버튼 문구.
 * @property rightTitle - 오른쪽 버튼 문구.
 * @property leftType - 왼쪽 버튼 스타일 유형.
 * @property rightType - 오른쪽 버튼 스타일 유형.
 * @property leftAction - 왼쪽 버튼 실행 동작.
 * @property rightAction - 오른쪽 버튼 실행 동작.
 */
export interface FooterConfig {
  size?: "large" | "small";
  title?: string;
  type?: "primary" | "secondary" | "tertiary";
  action?: string;
  leftTitle?: string;
  rightTitle?: string;
  leftType?: "primary" | "secondary" | "tertiary";
  rightType?: "primary" | "secondary" | "tertiary";
  leftAction?: string;
  rightAction?: string;
}
