import { useId } from "react";

import { HELP_TYPE_LABELS } from "@/constants/request/request-form";

/**
 * @interface RadioSectionProps
 * @description 요청할 도움 종류를 한 개 선택하는 입력 영역의 속성.
 * @property value - 현재 선택한 도움 종류 코드.
 * @property onChange - 새로 선택한 도움 종류 코드를 전달하는 함수.
 */
interface RadioSectionProps {
  value?: string | null;
  onChange?: (value: string) => void;
}

/**
 * @function RadioSection
 * @description 도움 종류 목록에서 한 항목을 선택하고 선택한 코드를 전달한다.
 * @param props - 현재 선택값과 선택 변경 함수.
 * @returns React.JSX.Element - 키보드로 선택할 수 있는 도움 종류 라디오 그룹.
 */
function RadioSection({ value, onChange }: RadioSectionProps) {
  const groupId = useId();

  return (
    <section className="flex flex-col">
      <span id={groupId} className="text-body-strong pb-2 text-gray-900">
        도움 종류 <span className="text-red-700">*</span>
      </span>
      <div
        role="radiogroup"
        aria-labelledby={groupId}
        aria-required="true"
        className="flex w-full flex-wrap gap-2"
      >
        {Object.entries(HELP_TYPE_LABELS).map(([item, label]) => (
          <label key={item} className="relative cursor-pointer">
            <input
              type="radio"
              name={groupId}
              value={item}
              checked={value === item}
              onChange={() => onChange?.(item)}
              className="peer sr-only"
            />
            <span className="border-opacity-100 bg-base-000 text-body-small flex items-center justify-center rounded-xl border px-4 py-2 text-olive-900 peer-checked:bg-olive-300 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-olive-600">
              {label}
            </span>
          </label>
        ))}
      </div>
    </section>
  );
}

export default RadioSection;
