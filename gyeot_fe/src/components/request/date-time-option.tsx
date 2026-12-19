import { DATE_TIME_OPTION_CONFIGS } from "@/constants/request/date-time";
import { getValidatedNumericValue } from "@/utils/request/validate-input";
import { cn } from "@/utils/shared/cn";

import type { DateTimeOptionProps } from "@/interfaces/request/date-time-option-interface";
import type { ChangeEvent } from "react";

/**
 * sections: [{ type: "date" | "time" | "dueDate", title: "날짜" }, ...]
 * 배열 순서대로 입력 그룹을 렌더링하고, 모든 그룹은 하나의 value 객체를 공유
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
