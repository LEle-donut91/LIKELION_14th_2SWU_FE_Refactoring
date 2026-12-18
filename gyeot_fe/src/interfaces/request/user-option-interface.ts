/**
 * @interface UserOptionProps
 * @description 요청 대상자 선택 컴포넌트의 속성.
 * @property data - 표시할 항목 목록.
 * @property data.id - 고유 식별자.
 * @property data.userName - 사용자 이름.
 * @property data.isGuardian - 보호자 여부.
 * @property selectedValue - 선택한 항목의 식별자.
 * @property onSelect - 항목 선택 함수.
 */
export interface UserOptionProps {
  data?: { id: string; userName: string; isGuardian?: boolean }[];
  selectedValue?: string;
  onSelect: (value: string) => void;
}
