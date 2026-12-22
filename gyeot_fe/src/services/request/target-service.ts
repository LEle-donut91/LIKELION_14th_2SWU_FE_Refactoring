import type {
  RequestTargetModel,
  RequestTargetsResponseDTO,
} from "@/types/request/target-data";

/**
 * @function getRequestTargetsService
 * @description 원본처럼 후보 사용자 식별자를 문자열로 통일하고 폼 선택 데이터로 변환한다.
 * @param response - 대상 후보 조회 응답.
 * @returns RequestTargetModel[] - 폼에서 선택할 후보 사용자 목록.
 */
export function getRequestTargetsService(
  response: RequestTargetsResponseDTO,
): RequestTargetModel[] {
  return (response.data?.items ?? []).map((item) => ({
    id: String(item.userId),
    userName: item.name,
    isGuardian: Boolean(item.isGuardian),
  }));
}
