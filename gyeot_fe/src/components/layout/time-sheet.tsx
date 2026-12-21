import { useState } from "react";
import { Sheet } from "react-modal-sheet";

import type { Dispatch, ReactNode, SetStateAction } from "react";

/**
 * @interface TimeSheetProps
 * @description 날짜와 시간 입력 시트 컴포넌트의 속성.
 * @property isOpen - 시트 열림 여부.
 * @property onClose - 시트 닫기 함수.
 * @property value - 현재 입력값 또는 선택값.
 * @property onConfirm - 임시 선택값 확정 함수.
 * @property children - 임시 선택값과 갱신 함수를 받아 내용을 렌더링하는 함수.
 */
interface TimeSheetProps<T> {
  isOpen: boolean;
  onClose: () => void;
  value: T;
  onConfirm?: (value: T) => void;
  children: (value: T, setValue: Dispatch<SetStateAction<T>>) => ReactNode;
}

/**
 * @function TimeSheet
 * @description TimeSheet 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function TimeSheet<T>({
  isOpen,
  onClose,
  value,
  onConfirm,
  children,
}: TimeSheetProps<T>) {
  // 부모의 실제 상태와 분리하여 시트 내부에서 관리할 임시 상태
  const [tempValue, setTempValue] = useState(value);

  // 시트가 열리는 순간마다 부모의 최신 값으로 임시 상태 동기화
  const [prevIsOpen, setPrevIsOpen] = useState(isOpen);
  if (isOpen !== prevIsOpen) {
    setPrevIsOpen(isOpen);
    if (isOpen) setTempValue(value);
  }

  // [확인] 버튼을 눌렀을 때만 부모로 값 전달 및 시트 닫기
  const handleConfirm = () => {
    onConfirm?.(tempValue);
    onClose();
  };

  return (
    <Sheet isOpen={isOpen} onClose={onClose}>
      <Sheet.Container className="right-0! left-0! m-[0_auto]! h-auto! max-w-100.5! rounded-tl-[20px]! rounded-tr-[20px]!">
        <Sheet.Header />
        <Sheet.Content className="pointer-events-auto! p-[16px_16px_64px]">
          {/* 주입된 DateTimeOption 영역 */}
          <div>{children(tempValue, setTempValue)}</div>

          {/* 하단 확인 버튼 */}
          <button
            type="button"
            className="m-0 w-full cursor-pointer appearance-none rounded-2xl border-0 bg-olive-200 p-4 text-olive-900"
            onClick={handleConfirm}
          >
            <span className="text-body-strong">확인</span>
          </button>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onClick={onClose} />
    </Sheet>
  );
}

export default TimeSheet;
