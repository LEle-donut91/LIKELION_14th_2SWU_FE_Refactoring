/**
 * @interface DateTimeField
 * @description 날짜와 시간 입력 필드의 표시 및 범위 설정.
 * @property key - 입력 필드 키.
 * @property placeholder - 빈 입력 영역에 표시할 문구.
 * @property maxLength - 최대 입력 문자 수.
 * @property label - 항목 표시 문구.
 * @property className - 입력 필드 CSS 클래스.
 * @property min - 허용하는 최솟값.
 * @property max - 허용하는 최댓값.
 */
export interface DateTimeField {
  key: string;
  placeholder: string;
  maxLength: number;
  label: string;
  className: string;
  min: number;
  max?: number;
}

/**
 * @interface DateTimeSection
 * @description 날짜와 시간 입력 그룹의 구분 및 제목.
 * @property type - 표시 유형.
 * @property title - 표시할 제목.
 */
export interface DateTimeSection {
  type: "date" | "time" | "dueDate";
  title: string;
}

/**
 * @interface DateTimeInput
 * @description 날짜·시간·응답기한 입력창의 문자열 값. 미완성 입력도 저장한다.
 */
export interface DateTimeInput {
  [key: string]: string;
}
