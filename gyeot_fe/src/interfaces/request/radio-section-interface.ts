/**
 * @interface RadioSectionProps
 * @description 요청할 도움 종류를 한 개 선택하는 입력 영역의 속성.
 * @property value - 현재 선택한 도움 종류 코드.
 * @property onChange - 새로 선택한 도움 종류 코드를 전달하는 함수.
 */
export interface RadioSectionProps {
  value?: string | null;
  onChange?: (value: string) => void;
}
