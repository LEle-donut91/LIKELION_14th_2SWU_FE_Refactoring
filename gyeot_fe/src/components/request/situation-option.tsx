import { cn } from "@/utils/shared/cn";

import type { SituationOptionProps } from "@/interfaces/request/situation-option-interface";

function SituationOption({
  data = [], // 상황 목록 [{ id, title, dateRangeText, joinCount }, ...]
  selectedValue, // 현재 전체 그룹에서 선택된 라디오 버튼의 ID
  onSelect, // 라디오 버튼 선택 시 선택된 ID를 전달하는 콜백 함수
}: SituationOptionProps) {
  return (
    <div className="mb-12 flex flex-col gap-3">
      {data.map(({ id, title, dateRangeText, joinCount }) => {
        // 현재 항목의 ID와 선택된 값이 일치하는지 확인
        const isSelected = selectedValue === id;

        return (
          <label
            key={id}
            className={cn(
              `bg-base-000 flex cursor-pointer rounded-2xl border border-gray-100 p-[16px_24px] ${isSelected ? "border border-olive-300 bg-olive-100" : ""}`,
            )}
          >
            <input
              type="radio"
              id={id}
              className="sr-only"
              name="situationOptionGroup" // 동일한 name으로 하나의 그룹으로 묶음 (중복 선택 방지)
              checked={isSelected}
              onChange={() => onSelect(id)}
            />
            <div className="flex flex-1 flex-col justify-center text-gray-900">
              <span className="text-body-strong">{title}</span>
              <div className="flex items-center">
                <span className="text-caption-medium">{dateRangeText}</span>
                {joinCount != null && (
                  <>
                    <div className="box-border flex h-4 w-4 items-center justify-center p-[6.7px_1.3px]">
                      <div className="w-[2.7px] self-stretch rounded-[50%] bg-gray-900" />
                    </div>
                    <span className="text-caption-medium">
                      참여자 {joinCount}명
                    </span>
                  </>
                )}
              </div>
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

export default SituationOption;
