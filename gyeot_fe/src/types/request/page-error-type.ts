import type { RequestId } from "@/types/request/id-type";

/**
 * @interface CreationError
 * @description 요청 작성 화면에서 처리할 오류.
 * @property targetPage - 오류를 처리할 화면.
 * @property sheet - 오류 발생 시 열 입력 시트.
 * @property field - 오류를 표시할 입력 필드.
 */
export interface CreationError {
  targetPage: "request";
  sheet?: "situation" | "user" | "start" | "end" | "dueDate";
  field?: "location" | "content";
}

/**
 * @interface ReassignError
 * @description 다시 부탁하기 또는 요청 상세 화면에서 처리할 오류.
 * @property targetPage - 오류를 처리할 화면.
 * @property requestId - 오류가 발생한 요청의 식별자.
 * @property sheet - 오류 발생 시 열 입력 시트.
 * @property clearSelectedUser - 선택한 사용자를 초기화할지 여부.
 */
export interface ReassignError {
  targetPage: "askAgain" | "requestDetail";
  requestId: RequestId;
  sheet?: "user" | "dueDate";
  clearSelectedUser?: boolean;
}

/**
 * @interface EditError
 * @description 요청 수정 화면에서 처리할 오류.
 * @property targetPage - 오류를 처리할 화면.
 * @property requestId - 오류가 발생한 요청의 식별자.
 * @property sheet - 오류 발생 시 열 입력 시트.
 */
export interface EditError {
  targetPage: "editForm";
  requestId: RequestId;
  sheet: "start";
}

/**
 * @typedef RequestPageError
 * @description 요청 화면별 처리 오류의 통합 타입.
 */
export type RequestPageError = CreationError | ReassignError | EditError;
