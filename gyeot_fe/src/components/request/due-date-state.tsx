import { useTimer } from "@/hooks/request/use-timer";
import { cn } from "@/utils/cn";
import { parseTimeToSeconds } from "@/utils/request/get-timer";

/**
 * @interface DueDateStateProps
 * @description 응답 또는 정보 접근 기한 표시 영역의 속성.
 * @property isResponse - 응답기한 카운트다운 표시 여부. false이면 dueDate를 그대로 표시한다.
 * @property isDeadline - dueDate가 절대 기한 ISO 문자열인지 여부. 카운트다운에서만 사용한다.
 * @property title - 표시할 기한 제목.
 * @property dueDate - HH:MM:SS 시간, 절대 기한 ISO 문자열 또는 일반 표시 문구.
 * @property isLoading - 조회 중 기한 영역을 숨길지 여부.
 */
interface DueDateStateProps {
  isResponse?: boolean;
  isDeadline?: boolean;
  title: string;
  dueDate: string;
  isLoading?: boolean;
}

/**
 * @function DueDateState
 * @description 조회 중에는 렌더링하지 않고, 조회 후에는 응답 카운트다운 또는 접근 기한을 표시한다.
 * @param props - 기한 종류, 카운트다운 방식, 제목과 기한 값.
 * @returns React.JSX.Element | null - 기한 안내 영역. 조회 중에는 null.
 */
function DueDateState({
  isResponse = false,
  isDeadline = false,
  title,
  dueDate,
  isLoading = false,
}: DueDateStateProps) {
  const { hour, minute, second } = useTimer(
    isDeadline ? 0 : parseTimeToSeconds(dueDate),
    isResponse && !isLoading,
    isDeadline ? dueDate : null,
  );

  if (isLoading) return null;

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
