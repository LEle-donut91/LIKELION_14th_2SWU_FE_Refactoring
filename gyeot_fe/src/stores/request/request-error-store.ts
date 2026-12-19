import { create } from "zustand";

import type { RequestErrorStore } from "@/interfaces/request/request-error-store-interface";

/**
 * @function useRequestErrorStore
 * @description 요청 화면 사이에 오류 처리 정보를 전달하는 Zustand 훅. 처리 후 setError(null)로 비운다.
 * @param selector - 구독할 상태나 함수를 선택하는 함수.
 * @returns selector가 선택한 상태 또는 함수. 생략하면 스토어 전체 상태.
 */
export const useRequestErrorStore = create<RequestErrorStore>((set) => ({
  error: null,
  /**
   * @function setError
   * @description 처리할 오류를 저장하거나 null로 초기화한다.
   * @param error - 대상 화면과 복구 정보를 담은 오류 또는 null.
   * @returns void
   */
  setError: (error) => set({ error }),
}));
