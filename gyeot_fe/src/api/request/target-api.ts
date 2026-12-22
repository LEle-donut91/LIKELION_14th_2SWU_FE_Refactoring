import { axiosInstance } from "@/api/axios-instance";
import { REQUEST_API_URLS } from "@/constants/api-url";

import type { RequestId } from "@/types/request/id-type";
import type { RequestTargetsResponseDTO } from "@/types/request/target-data";

/**
 * @function getRequestTargetsApi
 * @description 같은 내용 요청에서 기존 대상자가 여전히 유효한 후보인지 조회한다.
 * @param situationId - 요청에 연결된 진행 중 상황 식별자.
 * @param signal - 조회 취소 신호.
 * @returns Promise<RequestTargetsResponseDTO> - 후보 사용자 응답.
 */
export async function getRequestTargetsApi(
  situationId: RequestId | null,
  signal?: AbortSignal,
): Promise<RequestTargetsResponseDTO> {
  const response = await axiosInstance.get<RequestTargetsResponseDTO>(
    REQUEST_API_URLS.targetCandidates,
    { params: { situationId }, signal },
  );
  return response.data;
}
