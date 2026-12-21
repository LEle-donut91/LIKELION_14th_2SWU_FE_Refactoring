/**
 * @interface SafetyCardGroupProps
 * @description 안심카드 정보 그룹을 여는 버튼의 속성.
 * @property title - 정보 그룹 제목.
 * @property information - 공개 항목 요약 또는 접근 안내 문구.
 * @property onClick - 그룹을 선택했을 때 실행할 함수.
 */
interface SafetyCardGroupProps {
  title: string;
  information: string;
  onClick?: () => void;
}

/**
 * @function SafetyCardGroup
 * @description 안심카드 정보 그룹의 제목과 요약을 표시하고 클릭 동작을 연결한다.
 * @param props - 제목, 안내 문구 및 클릭 함수.
 * @returns React.JSX.Element - 안심카드 정보 그룹 버튼.
 */
function SafetyCardGroup({
  title,
  information,
  onClick,
}: SafetyCardGroupProps) {
  return (
    <button
      type="button"
      className="border-opacity-100 bg-base-000 m-0 flex w-full cursor-pointer appearance-none gap-4 rounded-2xl border p-4 shadow-[0_0_4px_var(--color-box-shadow)]"
      onClick={onClick}
    >
      <div className="flex flex-1 flex-col items-start gap-1 text-left">
        <span className="text-body-strong text-gray-900">{title}</span>
        <span className="text-body-small text-gray-500">{information}</span>
      </div>
      <div className="flex items-center justify-center p-[2.3px]">
        <img
          alt=""
          className="filter-[brightness(0)_saturate(100%)_invert(35%)_sepia(0%)_saturate(1181%)_hue-rotate(218deg)_brightness(100%)_contrast(77%)]"
          src="/icons/iconRight.svg"
        />
      </div>
    </button>
  );
}

export default SafetyCardGroup;
