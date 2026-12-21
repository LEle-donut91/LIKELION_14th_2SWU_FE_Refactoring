/**
 * @interface RequestStateProps
 * @description 요청 진행·종료 안내 영역의 속성.
 * @property isAssignee - 담당자용 초록색 안내 여부. false이면 빨간색 안내를 표시한다.
 * @property title - 상태 제목.
 * @property information - 상태에 대한 상세 안내.
 */
export interface RequestStateProps {
  isAssignee?: boolean;
  title: string;
  information: string;
}
