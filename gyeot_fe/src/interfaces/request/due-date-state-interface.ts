/**
 * @interface DueDateStateProps
 * @description 응답 또는 정보 접근 기한 표시 영역의 속성.
 * @property isResponse - 응답기한 카운트다운 표시 여부. false이면 dueDate를 그대로 표시한다.
 * @property isDeadline - dueDate가 절대 기한 ISO 문자열인지 여부. 카운트다운에서만 사용한다.
 * @property title - 표시할 기한 제목.
 * @property dueDate - HH:MM:SS 시간, 절대 기한 ISO 문자열 또는 일반 표시 문구.
 */
export interface DueDateStateProps {
  isResponse?: boolean;
  isDeadline?: boolean;
  title: string;
  dueDate: string;
}
