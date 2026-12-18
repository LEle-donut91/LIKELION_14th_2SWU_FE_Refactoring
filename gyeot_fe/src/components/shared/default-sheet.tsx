import { useState } from "react";
import { Sheet } from "react-modal-sheet";

import type { Dispatch, ReactNode, SetStateAction } from "react";

interface DefaultSheetProps<T> {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  value: T;
  onConfirm?: (value: T) => void;
  children: (value: T, setValue: Dispatch<SetStateAction<T>>) => ReactNode;
  confirmText?: string;
  getIsConfirmDisabled?: (value: T) => boolean;
}

/**
 * 라디오 + 체크박스 선택용 바텀시트
 *
 * - title / description : 상단 안내 문구
 * - value               : 부모가 가진 실제 선택 값(id) (시트가 열릴 때마다 임시 상태로 복사됨)
 * - onConfirm           : [확인] 클릭 시 임시 선택 값을 부모에게 전달
 * - children            : (tempValue, setTempValue) => ReactNode
 *                         시트 안에 들어갈 SituationOption / UserOption 등을 부모 컴포넌트에서 직접 주입
 * - confirmText         : 하단 버튼 문구 (기본값 "확인")
 * - getIsConfirmDisabled: (tempValue) => boolean, true면 하단 버튼 비활성화 (기본값: 항상 활성)
 * - description은 없으면 표시하지 않음
 */
function DefaultSheet<T>({
  isOpen,
  onClose,
  title,
  description,
  value,
  onConfirm,
  children,
  confirmText = "확인",
  getIsConfirmDisabled,
}: DefaultSheetProps<T>) {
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
        <Sheet.Content className="p-[16px_16px_64px]">
          {/* 실제로 보여줄 컨텐츠를 넣을 곳 */}

          {/* 상단 설명 */}
          <div className="mb-5 flex flex-col gap-2">
            <span className="text-title-medium">{title}</span>
            {description && (
              <span className="text-caption-medium">{description}</span>
            )}
          </div>

          {/* 주입된 Option 영역 */}
          <div>{children(tempValue, setTempValue)}</div>

          {/* 하단 확인 버튼 */}
          <button
            type="button"
            className="m-0 w-full cursor-pointer appearance-none rounded-2xl border-0 bg-olive-200 p-4 text-olive-900 disabled:cursor-default disabled:bg-gray-100 disabled:text-gray-400"
            onClick={handleConfirm}
            disabled={getIsConfirmDisabled?.(tempValue) ?? false}
          >
            <span className="text-body-strong">{confirmText}</span>
          </button>
        </Sheet.Content>
      </Sheet.Container>
      <Sheet.Backdrop onClick={onClose} />
    </Sheet>
  );
}

export default DefaultSheet;
