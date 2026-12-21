/**
 * @interface UserInfoProps
 * @description 요청 대상자의 이름·역할·상태를 표시하는 카드의 속성.
 * @property isAgain - 다시 부탁하기의 대상 이력 표시 여부. true이면 상태를 이름 아래에 표시한다.
 * @property state - 받는 사람 또는 대상 이력의 상태 문구.
 * @property userName - 사용자 이름.
 * @property part - 보호자 또는 나의 사람 등 사용자 역할.
 */
export interface UserInfoProps {
  isAgain?: boolean;
  state: string;
  userName: string;
  part: string;
}
