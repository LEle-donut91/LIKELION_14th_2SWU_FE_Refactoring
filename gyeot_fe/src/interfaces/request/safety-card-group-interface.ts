/**
 * @interface SafetyCardGroupProps
 * @description 안심카드 정보 그룹을 여는 버튼의 속성.
 * @property title - 정보 그룹 제목.
 * @property information - 공개 항목 요약 또는 접근 안내 문구.
 * @property onClick - 그룹을 선택했을 때 실행할 함수.
 */
export interface SafetyCardGroupProps {
  title: string;
  information: string;
  onClick?: () => void;
}
