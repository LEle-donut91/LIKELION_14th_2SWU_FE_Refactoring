import type { RequestPageError } from "@/types/request/page-error-type";

/**
 * @interface RequestErrorStore
 * @description 요청 오류 전달 스토어의 상태와 갱신 함수.
 * @property error - 처리할 요청 오류.
 * @property setError - 요청 오류 저장 또는 초기화 함수.
 */
export interface RequestErrorStore {
  error: RequestPageError | null;
  setError: (error: RequestPageError | null) => void;
}
