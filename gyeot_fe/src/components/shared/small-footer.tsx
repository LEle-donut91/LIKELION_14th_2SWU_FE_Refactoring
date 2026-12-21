import { cn } from "@/utils/shared/cn";

/**
 * @interface SmallFooterProps
 * @description 두 개의 하단 버튼 컴포넌트의 속성.
 * @property leftType - 왼쪽 버튼 스타일.
 * @property rightType - 오른쪽 버튼 스타일.
 * @property leftTitle - 왼쪽 버튼 문구.
 * @property rightTitle - 오른쪽 버튼 문구.
 * @property leftOnClick - 왼쪽 버튼 클릭 함수.
 * @property rightOnClick - 오른쪽 버튼 클릭 함수.
 */
interface SmallFooterProps {
  leftType?: "primary" | "secondary" | "tertiary";
  rightType?: "primary" | "secondary" | "tertiary";
  leftTitle: string;
  rightTitle: string;
  leftOnClick?: () => void;
  rightOnClick?: () => void;
}

/**
 * @function SmallFooter
 * @description SmallFooter 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function SmallFooter({
  leftType = "secondary",
  rightType = "primary",
  leftTitle,
  rightTitle,
  leftOnClick,
  rightOnClick,
}: SmallFooterProps) {
  return (
    <footer className="absolute bottom-0 box-border flex w-100.5 gap-2 rounded-[0_0_8px_8px] p-[16px_16px_40px_16px]">
      <button
        type="button"
        onClick={leftOnClick}
        className={cn(
          `m-0 w-full flex-1 cursor-pointer appearance-none rounded-2xl border-0 p-4 [box-shadow:0px_0px_4px_var(--color-box-shadow)] [background:none] ${leftType === "primary" ? "text-base-000 bg-olive-500" : leftType === "secondary" ? "border-opacity-100 border bg-olive-200 text-olive-900" : "bg-base-000 border border-olive-200 text-olive-900"}`,
        )}
      >
        <span className="text-body-strong">{leftTitle}</span>
      </button>
      <button
        type="button"
        onClick={rightOnClick}
        className={cn(
          `m-0 w-full flex-1 cursor-pointer appearance-none rounded-2xl border-0 p-4 [box-shadow:0px_0px_4px_var(--color-box-shadow)] [background:none] ${rightType === "primary" ? "text-base-000 bg-olive-500" : rightType === "secondary" ? "border-opacity-100 border bg-olive-200 text-olive-900" : "bg-base-000 border border-olive-200 text-olive-900"}`,
        )}
      >
        <span className="text-body-strong">{rightTitle}</span>
      </button>
    </footer>
  );
}

export default SmallFooter;
