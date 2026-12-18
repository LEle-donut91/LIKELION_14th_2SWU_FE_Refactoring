/**
 * @interface DateTimeOptionProps
 * @description 날짜와 시간 입력 그룹 컴포넌트의 속성.
 * @property sections - 날짜와 시간 입력 그룹 목록.
 * @property sections.type - 표시 유형.
 * @property sections.title - 표시할 제목.
 * @property value - 현재 입력값 또는 선택값.
 * @property onChange - 입력값 변경 함수.
 */
export interface DateTimeOptionProps {
  sections?: { type: "date" | "time" | "dueDate"; title?: string }[];
  value?: Record<string, string>;
  onChange?: (value: Record<string, string>) => void;
}
