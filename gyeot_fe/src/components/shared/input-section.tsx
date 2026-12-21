import { cn } from "@/utils/shared/cn";

import type { ChangeEventHandler, FocusEventHandler } from "react";

/**
 * @interface InputSectionProps
 * @description 공통 입력 영역 컴포넌트의 속성.
 * @property title - 표시할 제목.
 * @property isRequired - 필수 입력 표시 여부.
 * @property size - 입력 영역 크기.
 * @property value - 현재 입력값 또는 선택값.
 * @property onChange - 입력값 변경 함수.
 * @property onFocus - 포커스 처리 함수.
 * @property readOnly - 읽기 전용 여부.
 * @property placeholder - 빈 입력 영역에 표시할 문구.
 * @property maxLength - 최대 입력 문자 수.
 */
interface InputSectionProps {
  title: string;
  isRequired?: boolean;
  size?: "large" | "small";
  value?: string;
  onChange?: ChangeEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  onFocus?: FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
  readOnly?: boolean;
  placeholder?: string;
  maxLength?: number;
}

/**
 * @function InputSection
 * @description InputSection 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function InputSection({
  title,
  isRequired,
  size,
  value,
  onChange,
  onFocus,
  readOnly,
  placeholder = "입력", // 안내 문구 (shared 복사본에서 추가, 기본값은 요청 화면과 동일)
  maxLength,
}: InputSectionProps) {
  return (
    <section className="flex flex-col">
      {/* section 타이틀 (isRequired가 true일 때만 필수 표시 "*" 추가) */}
      <span className="text-body-strong p-[0px_0px_8px] text-gray-900">
        {title}
        {isRequired && (
          <>
            {" "}
            <span className="text-red-700">*</span>
          </>
        )}
      </span>
      {/* 내용 입력 칸 (size 값에 따라 input 또는 textarea 렌더링) */}
      {size === "large" ? (
        <textarea
          className={cn(
            `bg-base-000 border-opacity-200 text-body-medium flex min-h-34 resize-none items-center justify-center rounded-xl border p-4 text-gray-900 outline-none placeholder:text-gray-500 ${value ? "border border-olive-300" : ""}`,
          )}
          placeholder={placeholder}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          readOnly={readOnly}
        />
      ) : (
        <input
          type="text"
          className={cn(
            `bg-base-000 border-opacity-200 text-body-medium flex items-center justify-center rounded-xl border p-4 text-gray-900 outline-none placeholder:text-gray-500 ${value ? "border border-olive-300" : ""}`,
          )}
          placeholder={placeholder}
          maxLength={maxLength}
          value={value}
          onChange={onChange}
          onFocus={onFocus}
          readOnly={readOnly}
        />
      )}
    </section>
  );
}

export default InputSection;
