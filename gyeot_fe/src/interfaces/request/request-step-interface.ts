/**
 * @interface RequestStepProps
 * @description 요청 진행 단계 컴포넌트의 속성.
 * @property isRequester - 현재 사용자가 요청자인지 여부.
 * @property state - 요청 진행 상태.
 */
export interface RequestStepProps {
  isRequester?: boolean;
  state: string;
}
