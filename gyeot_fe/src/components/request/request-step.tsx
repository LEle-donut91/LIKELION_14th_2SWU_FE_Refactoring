import { REQUEST_STATE } from "@/constants/request/enum";
import {
  REQUEST_STEP_LABELS,
  REQUEST_STEP_ORDER,
} from "@/constants/request/request-detail";
import { cn } from "@/utils/shared/cn";

/**
 * @interface RequestStepProps
 * @description 요청 진행 단계 컴포넌트의 속성.
 * @property isRequester - 현재 사용자가 요청자인지 여부.
 * @property state - 요청 진행 상태.
 */
interface RequestStepProps {
  isRequester?: boolean;
  state: string;
}

/**
 * @function RequestStep
 * @description RequestStep 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function RequestStep({ isRequester, state }: RequestStepProps) {
  // 요청자 화면일 때만 "요청" 단계 표시
  const steps = isRequester
    ? REQUEST_STEP_ORDER
    : REQUEST_STEP_ORDER.filter((step) => step !== REQUEST_STATE.REQUESTED);

  return (
    <div className="flex w-full gap-1">
      {steps.map((step) => {
        const currentIndex = REQUEST_STEP_ORDER.indexOf(state);
        const stepIndex = REQUEST_STEP_ORDER.indexOf(step);
        const isEnded =
          state === REQUEST_STATE.CANCELED || state === REQUEST_STATE.EXPIRED;
        return (
          <div
            key={step}
            className={cn(
              "border-opacity-100 flex flex-1 flex-col items-center justify-center rounded-sm border p-[6px_12px]",
              isEnded || stepIndex < currentIndex
                ? "bg-gray-200 text-gray-500"
                : stepIndex === currentIndex
                  ? "text-base-000 bg-olive-500"
                  : "bg-olive-100 text-gray-700",
            )}
          >
            <span className="text-caption-medium">
              {REQUEST_STEP_LABELS[step]}
            </span>
          </div>
        );
      })}
    </div>
  );
}

export default RequestStep;
