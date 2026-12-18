import { useState } from "react";
import { Sheet } from "react-modal-sheet";

import type { Dispatch, ReactNode, SetStateAction } from "react";

interface TimeSheetProps<T> {
  isOpen: boolean;
  onClose: () => void;
  value: T;
  onConfirm?: (value: T) => void;
  children: (value: T, setValue: Dispatch<SetStateAction<T>>) => ReactNode;
}

/**
 * 날짜/시간/응답기한 입력용 바텀시트
 *
 * - value     : 부모가 가진 실제 값 객체 (시트가 열릴 때마다 임시 상태로 복사됨)
 * - onConfirm : [확인] 클릭 시 임시 상태를 부모에게 전달
 * - children  : (tempValue, setTempValue) => ReactNode
 *               시트 안에 들어갈 DateTimeOption을 부모가 직접 주입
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
