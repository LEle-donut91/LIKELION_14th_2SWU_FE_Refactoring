import Modal from "react-modal";

interface DefaultModalProps {
  modalOpen: boolean;
  setModalOpen: (open: boolean) => void;
  title: string;
  description?: string;
  cancelTxt: string;
  confirmTxt: string;
  onConfirmClick: () => void;
}

function DefaultModal({
  modalOpen,
  setModalOpen,
  title,
  description,
  cancelTxt,
  confirmTxt,
  onConfirmClick,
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
          className="text-base-000 m-0 box-border flex w-39.5 cursor-pointer appearance-none items-center justify-center rounded-2xl border-0 border-olive-500 bg-olive-500 p-3 [box-shadow:0px_0px_4px_var(--color-box-shadow)] [background:none]"
        >
          <span className="text-body-small">{confirmTxt}</span>
        </button>
      </div>
    </Modal>
  );
}

export default DefaultModal;
