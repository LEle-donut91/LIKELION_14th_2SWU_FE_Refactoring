import { create } from "zustand";

import { TOAST_DURATION } from "@/constants/shared/toast-constant";

/**
 * @typedef {Object} ToastMessage 토스트 메시지 타입 정의
 * @property {number} id - 토스트 메시지의 고유 ID
 * @property {string} message - 토스트 메시지 내용
 */
interface ToastMessage {
  id: number;
  message: string;
}

/**
 * @typedef {Object} ToastStore 토스트 스토어 타입 정의
 * @property {ToastMessage | null} toast - 현재 표시되는 토스트 메시지
 * @property {number} nextId - 다음 토스트 메시지의 고유 ID
 * @property {(message: string) => void} showToast - 토스트 메시지를 표시하는 함수
 * @property {(id: number) => void} hideToast - 토스트 메시지를 닫는 함수
 */
interface ToastStore {
  toast: ToastMessage | null;
  nextId: number;
  showToast: (message: string) => void;
  hideToast: (id: number) => void;
}

/**
 * @function useToastStore
 * @description Zustand를 사용하여 토스트 메시지 상태를 관리하는 커스텀 훅을 생성한다.
 * @param {Function} selector - 스토어에서 구독할 상태나 함수를 선택하는 함수
 * @returns {ToastStore} 토스트 스토어 객체
 */
export const useToastStore = create<ToastStore>((set, get) => {
  // 타이머 ID를 저장하는 변수. 토스트 메시지가 표시되는 동안 타이머를 관리한다.
  let timerId: ReturnType<typeof setTimeout> | null = null;

  return {
    toast: null,
    nextId: 1,

    /**
     * @function showToast
     * @description 토스트 메시지를 표시하는 함수. 이전 토스트 메시지가 표시 중이면 타이머를 초기화하고, 새 토스트 메시지를 표시한다.
     * @param message - 표시할 토스트 메시지 내용
     * @returns void
     */
    showToast: (message) => {
      if (timerId !== null) clearTimeout(timerId); // 이전 토스트 메시지가 표시 중이면 타이머 초기화
      const id = get().nextId; // 새 토스트 메시지의 고유 ID
      timerId = setTimeout(() => get().hideToast(id), TOAST_DURATION); // TOAST_DURATION(ms) 후에 토스트 메시지를 자동으로 닫음
      set({ toast: { id, message }, nextId: id + 1 }); // 토스트 메시지 상태를 업데이트
    },

    /**
     * @function hideToast
     * @description 토스트 메시지를 닫는 함수. 전달된 ID와 현재 표시 중인 토스트 메시지의 ID가 일치하면 토스트를 닫는다.
     * @param id - 닫을 토스트 메시지의 고유 ID
     * @returns void
     */
    hideToast: (id) => {
      if (get().toast?.id !== id) return; // 현재 표시 중인 토스트 메시지의 ID와 전달된 ID가 다르면 리턴
      if (timerId !== null) clearTimeout(timerId); // 타이머가 존재하면 초기화
      timerId = null; // 타이머 ID를 null로 설정
      set({ toast: null }); // 토스트 메시지 상태를 null로 업데이트하여 토스트를 닫음
    },
  };
});
