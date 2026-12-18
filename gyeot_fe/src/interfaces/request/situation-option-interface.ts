/**
 * @interface SituationOptionProps
 * @description 상황 선택 컴포넌트의 속성.
 * @property data - 표시할 항목 목록.
 * @property data.id - 고유 식별자.
 * @property data.title - 표시할 제목.
 * @property data.dateRangeText - 상황 기간 표시 문구.
 * @property data.joinCount - 상황 참여자 수.
 * @property selectedValue - 선택한 항목의 식별자.
 * @property onSelect - 항목 선택 함수.
 */
export interface SituationOptionProps {
  data?: {
    id: string;
    title: string;
    dateRangeText?: string;
    joinCount?: number;
  }[];
  selectedValue?: string;
  onSelect: (value: string) => void;
}
