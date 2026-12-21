import { cn } from "@/utils/shared/cn";

import type { RequestStateProps } from "@/interfaces/request/request-state-interface";

/**
 * @function RequestState
 * @description 담당자 여부에 맞는 배경색으로 요청 상태와 상세 안내를 표시한다.
 * @param props - 담당자 여부, 상태 제목 및 상세 안내.
 * @returns React.JSX.Element - 요청 상태 안내 영역.
 */
function RequestState({
  isAssignee = false,
  title,
  information,
}: RequestStateProps) {
  return (
    <div
      className={cn(
        "text-base-000 flex items-center gap-1 rounded-xl px-4 py-3",
        isAssignee ? "bg-olive-500" : "bg-red-500",
      )}
    >
      <span className="text-body-strong">{title}</span>
      <span className="text-caption-medium">- {information}</span>
    </div>
  );
}

export default RequestState;
