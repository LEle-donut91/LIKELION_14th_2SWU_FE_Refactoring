import { DATE_TIME_OPTION_CONFIGS } from "@/constants/request/date-time";
import { getValidatedNumericValue } from "@/utils/request/validate-input";
import { cn } from "@/utils/shared/cn";

import type { ChangeEvent } from "react";

/**
 * @interface DateTimeOptionProps
 * @description 날짜와 시간 입력 그룹 컴포넌트의 속성.
 * @property sections - 날짜와 시간 입력 그룹 목록.
 * @property sections.type - 표시 유형.
 * @property sections.title - 표시할 제목.
 * @property value - 현재 입력값 또는 선택값.
 * @property onChange - 입력값 변경 함수.
 */
interface DateTimeOptionProps {
  sections?: { type: "date" | "time" | "dueDate"; title?: string }[];
  value?: Record<string, string>;
  onChange?: (value: Record<string, string>) => void;
}

/**
 * @function DateTimeOption
 * @description DateTimeOption 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function DateTimeOption({
  sections = [],
  value,
  onChange,
}: DateTimeOptionProps) {
  const current = value ?? {};

  const handleChange = (key: string, e: ChangeEvent<HTMLInputElement>) => {
    // 입력된 시간/날짜값 검증 및 보정
    const val = getValidatedNumericValue(key, e.target.value);
    onChange?.({ ...current, [key]: val });
  };

  return (
    <div className="mb-12 flex flex-col gap-6">
      {sections.map(({ type, title }) => (
        <div key={type} className="flex w-full flex-col">
          {title && (
            <span className="text-body-strong p-[0px_0px_8px] text-gray-900">
              {title}
            </span>
          )}

          <div className="flex items-center gap-3">
            {(DATE_TIME_OPTION_CONFIGS[type] || []).map((field) => (
              <div key={field.key} className="flex gap-1.5">
                <input
                  type="text"
                  inputMode="numeric"
                  aria-label={`${title ?? type} ${field.label}`}
                  className={cn(
                    `${field.key === "year" ? "w-25.5" : "w-20.75"} bg-base-000 border-opacity-200 text-body-medium box-border block rounded-xl border p-[12px_0px] text-center text-gray-900 outline-none placeholder:text-gray-500`,
                  )}
                  placeholder={field.placeholder}
                  maxLength={field.maxLength}
                  value={current[field.key] || ""}
                  onChange={(e) => handleChange(field.key, e)}
                />
                <span className="text-body-strong mt-auto text-gray-900">
                  {field.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default DateTimeOption;
