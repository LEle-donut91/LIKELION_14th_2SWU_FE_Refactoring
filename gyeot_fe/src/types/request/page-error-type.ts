import type {
  CreationError,
  ReassignError,
  EditError,
} from "@/interfaces/request/page-error-interface";

/**
 * @typedef RequestPageError
 * @description 요청 화면별 처리 오류의 통합 타입.
 */
export type RequestPageError = CreationError | ReassignError | EditError;
