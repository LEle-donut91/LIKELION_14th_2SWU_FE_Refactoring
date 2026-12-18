import type { RequestForm } from "@/interfaces/request/form-interface";

/**
 * @typedef RequestErrors
 * @description 필드별 검증 실패 문구.
 */
export type RequestErrors = Partial<
  Record<keyof RequestForm | "noChanges", string>
>;
