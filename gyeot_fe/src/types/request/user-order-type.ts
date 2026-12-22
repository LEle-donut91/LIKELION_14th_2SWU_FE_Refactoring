/**
 * @interface UserOrderItem
 * @description 부탁 순서 목록의 사용자 항목.
 * @property order - 목록 안에서 고유한 부탁 순서 번호.
 * @property userName - 사용자 이름.
 * @property state - 배지 상태 코드 또는 직접 표시할 상태 문구. 없으면 배지를 숨긴다.
 */
export interface UserOrderItem {
  order: number;
  userName: string;
  state?: string | null;
}
