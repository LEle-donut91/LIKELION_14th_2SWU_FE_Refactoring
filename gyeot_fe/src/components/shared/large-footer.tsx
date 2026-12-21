import { cn } from "@/utils/shared/cn";

/**
 * @interface LargeFooterProps
 * @description 단일 하단 버튼 컴포넌트의 속성.
 * @property title - 표시할 제목.
 * @property type - 표시 유형.
 * @property onClick - 클릭 처리 함수.
 */
interface LargeFooterProps {
  title: string;
  type?: "primary" | "secondary";
  onClick?: () => void;
}

/**
 * @function LargeFooter
 * @description LargeFooter 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function LargeFooter({ title, type = "primary", onClick }: LargeFooterProps) {
  return (
    <footer className="absolute bottom-0 box-border w-100.5 rounded-[0_0_8px_8px] p-[16px_16px_40px_16px]">
      <button
        type="button"
        onClick={onClick}
        className={cn(
          `m-0 w-full cursor-pointer appearance-none rounded-2xl border-0 bg-olive-500 p-4 [box-shadow:0px_0px_4px_var(--color-box-shadow)] ${type === "primary" ? "text-base-000 bg-olive-500" : type === "secondary" ? "bg-olive-200 text-olive-900" : ""}`,
        )}
      >
        <span className="text-body-strong">{title}</span>
      </button>
    </footer>
  );
}

export default LargeFooter;
