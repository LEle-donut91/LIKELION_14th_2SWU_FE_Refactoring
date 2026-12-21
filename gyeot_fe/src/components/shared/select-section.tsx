import { cn } from "@/utils/shared/cn";

/**
 * @interface SelectSectionProps
 * @description 선택 시트를 여는 공통 영역 컴포넌트의 속성.
 * @property title - 표시할 제목.
 * @property isRequired - 필수 입력 표시 여부.
 * @property text - 선택값 표시 문구.
 * @property width - 선택 영역 너비.
 * @property onClick - 클릭 처리 함수.
 * @property isSelected - 선택 상태 직접 지정값. 생략하면 표시 문구로 판단한다.
 */
interface SelectSectionProps {
  title: string;
  isRequired?: boolean;
  text?: string;
  width?: "large" | "small";
  onClick?: () => void;
  isSelected?: boolean;
}

// isSelected: 선택 상태를 직접 지정할 때 사용 (미전달 시 기존처럼 text로 판단)
//   예) H-04 사람 별 보기는 기본 문구가 "전체"라 text만으로는 선택 여부를 알 수 없음
function SelectSection({
  title,
  isRequired,
  text,
  width = "large",
  onClick,
  isSelected: isSelectedProp,
}: SelectSectionProps) {
  // 텍스트가 존재하고 "한 명 선택/선택"이 아닐 때만 active 스타일 적용
  const isSelected =
    isSelectedProp ??
    (text && text !== "선택" && text !== "한 명 선택" && text.trim() !== "");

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

      {/* 버튼 (선택 시트 표시) */}
      <button
        type="button"
        onClick={onClick}
        className={cn(
          "bg-base-000 m-0 flex cursor-pointer appearance-none items-center justify-center rounded-xl border p-4 [&>span]:flex-1 [&>span]:text-left",
          isSelected ? "border-olive-300" : "border-opacity-200",
          width === "small" ? "w-45.25" : "w-full",
        )}
      >
        <span
          className={cn(
            "text-body-medium",
            isSelected ? "text-gray-900" : "text-gray-500",
          )}
        >
          {text}
        </span>
        <img
          alt=""
          src="/icons/iconDown.svg"
          className="box-border h-5 w-5 p-[1.7px] filter-[brightness(0)_saturate(100%)_invert(37%)_sepia(7%)_saturate(175%)_hue-rotate(7deg)_brightness(100%)_contrast(89%)]"
        />
      </button>
    </section>
  );
}

export default SelectSection;
