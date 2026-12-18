import { cn } from "@/utils/shared/cn";

interface LargeFooterProps {
  title: string;
  type?: "primary" | "secondary";
  onClick?: () => void;
}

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
