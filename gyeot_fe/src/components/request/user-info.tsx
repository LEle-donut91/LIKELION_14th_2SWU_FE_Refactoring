/**
 * @interface UserInfoProps
 * @description 요청 대상자의 이름·역할·상태를 표시하는 카드의 속성.
 * @property isAgain - 다시 부탁하기의 대상 이력 표시 여부. true이면 상태를 이름 아래에 표시한다.
 * @property state - 받는 사람 또는 대상 이력의 상태 문구.
 * @property userName - 사용자 이름.
 * @property part - 보호자 또는 나의 사람 등 사용자 역할.
 */
interface UserInfoProps {
  isAgain?: boolean;
  state: string;
  userName: string;
  part: string;
}

/**
 * @function UserInfo
 * @description 요청 대상자의 프로필 자리·이름·역할과 상태를 화면 용도에 맞는 순서로 표시한다.
 * @param props - 대상 이력 여부, 상태, 사용자 이름과 역할.
 * @returns React.JSX.Element - 요청 대상자 정보 카드.
 */
function UserInfo({ isAgain = false, state, userName, part }: UserInfoProps) {
  const userDetails = (
    <div className="flex items-center">
      <span className="text-body-strong text-olive-600">{userName}</span>
      <div className="flex w-4 items-center justify-center">
        <img alt="" className="w-[13.3px]" src="/icons/iconPoint.svg" />
      </div>
      <span className="text-caption-medium text-gray-900">{part}</span>
    </div>
  );
  const stateText = (
    <span className="text-body-small text-gray-900">{state}</span>
  );

  return (
    <div className="border-opacity-100 bg-base-000 flex gap-4 rounded-2xl border p-4 shadow-[0_0_4px_var(--color-box-shadow)]">
      <div
        aria-hidden="true"
        className="bg-user-profile size-13 rounded-full"
      />
      <div className="flex flex-1 flex-col justify-center">
        {isAgain ? (
          <>
            {userDetails}
            {stateText}
          </>
        ) : (
          <>
            {stateText}
            {userDetails}
          </>
        )}
      </div>
    </div>
  );
}

export default UserInfo;
