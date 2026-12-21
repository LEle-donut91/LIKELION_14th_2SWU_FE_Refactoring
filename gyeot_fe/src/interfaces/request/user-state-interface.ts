/**
 * @interface UserStateProps
 * @description 사용자 이름과 요청 상태 문구를 표시하는 카드의 속성.
 * @property userName - 사용자 이름.
 * @property userState - 사용자 이름 아래에 표시할 상태 문구.
 */
export interface UserStateProps {
  userName: string;
  userState: string;
}
