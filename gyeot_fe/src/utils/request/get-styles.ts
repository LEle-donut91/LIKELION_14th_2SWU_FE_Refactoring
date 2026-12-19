import {
  REQUEST_STEP_ORDER,
  REQUEST_ENDED_STATES,
} from "@/constants/request/request-detail";

/**
 * @function getRequestStepStyle
 * @description 요청의 현재 단계와 비교해 이전·현재·미래 단계의 클래스를 반환한다.
 * @param step - 표시할 단계.
 * @param currentState - 요청의 현재 상태.
 * @param styles - 이전·현재·미래 단계의 클래스 문자열.
 * @returns string
 */
export function getRequestStepStyle(
  step: string,
  currentState: string,
  styles: { previous: string; current: string; future: string },
): string {
  // 취소/만료 상태라면 모든 단계를 이전 단계 스타일로 통일
  if (REQUEST_ENDED_STATES.includes(currentState)) return styles.previous;

  // cur: 현재 상태가 몇 번째 단계인지 / idx: 지금 그리는 단계가 몇 번째인지
  const cur = REQUEST_STEP_ORDER.indexOf(currentState);
  const idx = REQUEST_STEP_ORDER.indexOf(step);

  // 현재 단계 -> current / 지나간 단계 -> previous / 앞으로 올 단계 -> future
  if (idx === cur) return styles.current;
  return idx < cur ? styles.previous : styles.future;
}
