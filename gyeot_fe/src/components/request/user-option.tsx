import { cn } from "@/utils/shared/cn";

/**
 * @interface UserOptionProps
 * @description 요청 대상자 선택 컴포넌트의 속성.
 * @property data - 표시할 항목 목록.
 * @property data.id - 고유 식별자.
 * @property data.userName - 사용자 이름.
 * @property data.isGuardian - 보호자 여부.
 * @property selectedValue - 선택한 항목의 식별자.
 * @property onSelect - 항목 선택 함수.
 */
interface UserOptionProps {
  data?: { id: string; userName: string; isGuardian?: boolean }[];
  selectedValue?: string;
  onSelect: (value: string) => void;
}

/**
 * @function UserOption
 * @description UserOption 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function UserOption({
  data = [], // 요청 대상 목록 [{ id, userName, isGuardian }, ...]
  selectedValue, // 현재 전체 그룹에서 선택된 라디오 버튼의 ID
  onSelect, // 라디오 버튼 선택 시 선택된 ID를 전달하는 콜백 함수
}: UserOptionProps) {
  return (
    <div className="mb-12 flex flex-col gap-3">
      {data.map(({ id, userName, isGuardian }) => {
        // 현재 항목의 ID와 선택된 값이 일치하는지 확인
        const isSelected = selectedValue === id;

        return (
          <label
            key={id}
            className={cn(
              `bg-base-000 flex cursor-pointer items-center justify-center rounded-2xl border border-gray-100 p-[12px_16px] ${isSelected ? "border border-olive-300 bg-olive-100" : ""}`,
            )}
          >
            <input
              type="radio"
              id={id}
              className="sr-only"
              name="userOptionGroup" // 동일한 name으로 하나의 그룹으로 묶음 (중복 선택 방지)
              checked={isSelected}
              onChange={() => onSelect(id)}
            />
            <div className="bg-user-profile h-10 w-10 rounded-[999px]" />
            <div className="flex flex-1 gap-2">
              <span className="text-body-strong ml-2 text-gray-900">
                {userName}
              </span>
              {isGuardian && (
                <div className="bg-beige-500 flex items-center justify-center rounded-[999px] p-[4px_8px]">
                  <span className="text-base-000 text-caption-medium">
                    보호자
                  </span>
                </div>
              )}
            </div>

            <img
              alt=""
              src={
                isSelected
                  ? "/icons/iconRadioOn.svg"
                  : "/icons/iconRadioOff.svg"
              }
              className={
                isSelected
                  ? "filter-[brightness(0)_saturate(100%)_invert(39%)_sepia(54%)_saturate(515%)_hue-rotate(41deg)_brightness(94%)_contrast(85%)]"
                  : "filter-[brightness(0)_saturate(100%)_invert(54%)_sepia(9%)_saturate(160%)_hue-rotate(13deg)_brightness(96%)_contrast(90%)]"
              }
            />
          </label>
        );
      })}
    </div>
  );
}

export default UserOption;
