/**
 * @interface ToastMessage
 * @description 화면에 표시하는 토스트 메시지.
 * @property id - 고유 식별자.
 * @property message - 표시할 메시지.
 */
export interface ToastMessage {
  id: number;
  message: string;
}

/**
 * @interface ToastStore
 * @description 토스트 스토어의 상태와 표시 및 숨김 함수.
 * @property toast - 표시 중인 토스트 메시지.
 * @property nextId - 다음 토스트 식별자.
 * @property showToast - 토스트 메시지 표시 함수.
 * @property hideToast - 식별자가 일치하는 토스트 숨김 함수.
 */
export interface ToastStore {
  toast: ToastMessage | null;
  nextId: number;
  showToast: (message: string) => void;
  hideToast: (id: number) => void;
}
