/**
 * @interface CheckOptionProps
 * @description 공개 정보 체크박스 선택 컴포넌트의 속성.
 * @property data - 표시할 항목 목록.
 * @property data.id - 고유 식별자.
 * @property data.title - 표시할 제목.
 * @property data.description - 표시할 설명.
 * @property checkedValue - 선택한 항목의 식별자 목록.
 * @property onChecked - 체크 항목 변경 함수.
 */
export interface CheckOptionProps {
  data?: { id: string; title: string; description?: string }[];
  checkedValue: string[];
  onChecked: (value: string[]) => void;
}
