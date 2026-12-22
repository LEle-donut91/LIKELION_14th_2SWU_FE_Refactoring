import { axiosInstance } from "@/api/axios-instance";
import { REQUEST_API_URLS } from "@/constants/api-url";

import type {
  RequestDetailDTO,
  RequestDetailResponseDTO,
} from "@/types/request/detail-data";
import type { RequestId } from "@/types/request/id-type";

/**
 * @function getRequestDetailApi
 * @description 식별자에 해당하는 요청 상세를 조회한다.
 * @param requestId - 조회할 요청 식별자.
 * @param signal - 조회 취소 신호.
 * @returns Promise<RequestDetailResponseDTO | RequestDetailDTO> - 서버가 반환한 상세 응답.
 */
export async function getRequestDetailApi(
  requestId: RequestId,
  signal?: AbortSignal,
): Promise<RequestDetailResponseDTO | RequestDetailDTO> {
  const response = await axiosInstance.get<
    RequestDetailResponseDTO | RequestDetailDTO
  >(REQUEST_API_URLS.detail(requestId), { signal });
  return response.data;
}
