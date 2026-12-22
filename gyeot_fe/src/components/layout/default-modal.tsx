import Modal from "react-modal";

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
 * @property isConfirmDisabled - 확인 요청을 준비하거나 처리하는 동안 버튼을 비활성화할지 여부.
 */
interface DefaultModalProps {
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  title: string;
  description?: string;
  cancelTxt: string;
  confirmTxt: string;
  onConfirmClick: () => void;
  isConfirmDisabled?: boolean;
}

/**
 * @function DefaultModal
 * @description 공통 확인 모달을 표시하고 필요할 때 확인 버튼의 중복 클릭을 차단한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function DefaultModal({
  modalOpen,
  setModalOpen,
  title,
  description,
  cancelTxt,
  confirmTxt,
  onConfirmClick,
  isConfirmDisabled = false,
}: DefaultModalProps) {
  return (
    <Modal
      isOpen={modalOpen}
      onRequestClose={() => setModalOpen(false)}
      overlayClassName="fixed top-0 left-0 right-0 bottom-0 bg-opacity-400 flex items-center justify-center"
      className="bg-base-000 flex flex-col gap-4 rounded-[20px] p-[20px_16px_16px]"
      ariaHideApp={false}
    >
      <div className="flex flex-col gap-2 text-center">
        <span className="text-body-strong text-olive-600">{title}</span>
        <span className="text-body-small text-gray-900">{description}</span>
      </div>
      <div className="flex gap-1.5">
        <button
          type="button"
          onClick={() => setModalOpen(false)}
          className="bg-base-000 m-0 box-border flex w-39.5 cursor-pointer appearance-none items-center justify-center rounded-2xl border-0 border-olive-200 p-3 text-olive-900 [box-shadow:0px_0px_4px_var(--color-box-shadow)] [background:none]"
        >
          <span className="text-body-small">{cancelTxt}</span>
        </button>
        <button
          type="button"
          onClick={onConfirmClick}
          disabled={isConfirmDisabled}
          className="text-base-000 m-0 box-border flex w-39.5 cursor-pointer appearance-none items-center justify-center rounded-2xl border-0 border-olive-500 bg-olive-500 p-3 [box-shadow:0px_0px_4px_var(--color-box-shadow)] [background:none]"
        >
          <span className="text-body-small">{confirmTxt}</span>
        </button>
      </div>
    </Modal>
  );
}

export default DefaultModal;
