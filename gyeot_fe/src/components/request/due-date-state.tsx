import { useTimer } from "@/hooks/request/use-timer";
import { parseTimeToSeconds } from "@/utils/request/get-timer";
import { cn } from "@/utils/shared/cn";

import type { DueDateStateProps } from "@/interfaces/request/due-date-state-interface";

/**
 * @function DueDateState
 * @description 응답기한은 카운트다운으로, 접근 기한은 전달받은 문구로 표시한다.
 * @param props - 기한 종류, 카운트다운 방식, 제목과 기한 값.
 * @returns React.JSX.Element - 기한 안내 영역.
 */
function DueDateState({
  isResponse = false,
  isDeadline = false,
  title,
  dueDate,
}: DueDateStateProps) {
  const { hour, minute, second } = useTimer(
    isDeadline ? 0 : parseTimeToSeconds(dueDate),
    isResponse,
    isDeadline ? dueDate : null,
  );

  return (
    <div
      className={cn(
        "flex rounded-2xl px-4",
        isResponse ? "bg-beige-100 py-4" : "bg-olive-200 py-3",
      )}
    >
      <span className="text-body-small flex-1 text-gray-900">{title}</span>
      <span
        className={`ml-auto ${isResponse ? "text-body-strong text-beige-600" : "text-body-small text-gray-900"}`}
      >
        {isResponse ? `${hour}:${minute}:${second}` : dueDate}
      </span>
    </div>
  );
}

export default DueDateState;
