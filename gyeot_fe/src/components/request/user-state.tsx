/**
 * @interface UserStateProps
 * @description 사용자 이름과 요청 상태 문구를 표시하는 카드의 속성.
 * @property userName - 사용자 이름.
 * @property userState - 사용자 이름 아래에 표시할 상태 문구.
 */
interface UserStateProps {
  userName: string;
  userState: string;
}

/**
 * @function UserState
 * @description 사용자 이름과 요청 상태를 프로필 자리 옆에 표시한다.
 * @param props - 사용자 이름과 상태 문구.
 * @returns React.JSX.Element - 사용자 상태 카드.
 */
function UserState({ userName, userState }: UserStateProps) {
  return (
    <div className="border-opacity-100 bg-base-000 flex gap-4 rounded-2xl border p-4 shadow-[0_0_4px_var(--color-box-shadow)]">
      <div
        aria-hidden="true"
        className="bg-user-profile size-13 rounded-full"
      />
      <div className="flex flex-1 flex-col justify-center">
        <span className="text-body-strong text-gray-900">{userName}</span>
        <span className="text-body-small text-olive-600">{userState}</span>
      </div>
    </div>
  );
}

export default UserState;
