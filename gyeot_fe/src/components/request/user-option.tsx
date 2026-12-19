import { cn } from "@/utils/shared/cn";

import type { UserOptionProps } from "@/interfaces/request/user-option-interface";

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
