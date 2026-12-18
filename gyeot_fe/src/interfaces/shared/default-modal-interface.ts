/**
 * @interface DefaultModalProps
 * @description 공통 확인 모달 컴포넌트의 속성.
 * @property modalOpen - 모달 열림 여부.
 * @property setModalOpen - 모달 열림 상태 변경 함수.
 * @property title - 표시할 제목.
 * @property description - 표시할 설명.
 * @property cancelTxt - 취소 버튼 문구.
 * @property confirmTxt - 확인 버튼 문구.
 * @property onConfirmClick - 확인 버튼 클릭 함수.
 */
export interface DefaultModalProps {
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  title: string;
  description?: string;
  cancelTxt: string;
  confirmTxt: string;
  onConfirmClick: () => void;
}
