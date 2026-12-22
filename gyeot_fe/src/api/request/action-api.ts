import { axiosInstance } from "@/api/axios-instance";
import { REQUEST_API_URLS } from "@/constants/api-url";

import type {
  RequestActionResponseDTO,
  RequestResponseRequestDTO,
} from "@/types/request/action-data";
import type { RequestId } from "@/types/request/id-type";

/**
 * @function postCancelApi
 * @description 원본 명세에 따라 요청을 취소한다.
 * @param requestId - 취소할 요청 식별자.
 * @returns Promise<RequestActionResponseDTO> - 서버의 처리 결과.
 */
export async function postCancelApi(
  requestId: RequestId,
): Promise<RequestActionResponseDTO> {
  const response = await axiosInstance.post<RequestActionResponseDTO>(
    REQUEST_API_URLS.cancel(requestId),
  );
  return response.data;
}

/**
 * @function postAcceptWithdrawApi
 * @description 담당자의 수락을 철회한다.
 * @param requestId - 수락을 철회할 요청 식별자.
 * @returns Promise<RequestActionResponseDTO> - 서버의 처리 결과.
 */
export async function postAcceptWithdrawApi(
  requestId: RequestId,
): Promise<RequestActionResponseDTO> {
  const response = await axiosInstance.post<RequestActionResponseDTO>(
    REQUEST_API_URLS.withdraw(requestId),
  );
  return response.data;
}

/**
 * @function postEditWithdrawApi
 * @description 요청자가 제출한 수정안을 철회한다.
 * @param requestId - 수정안이 속한 요청 식별자.
 * @param proposalId - 철회할 수정안 식별자.
 * @returns Promise<RequestActionResponseDTO> - 서버의 처리 결과.
 */
export async function postEditWithdrawApi(
  requestId: RequestId,
  proposalId: RequestId,
): Promise<RequestActionResponseDTO> {
  const response = await axiosInstance.post<RequestActionResponseDTO>(
    REQUEST_API_URLS.editWithdraw(requestId, proposalId),
  );
  return response.data;
}

/**
 * @function postStartApi
 * @description 요청의 돌봄 진행을 시작한다.
 * @param requestId - 시작할 요청 식별자.
 * @returns Promise<RequestActionResponseDTO> - 서버의 처리 결과.
 */
export async function postStartApi(
  requestId: RequestId,
): Promise<RequestActionResponseDTO> {
  const response = await axiosInstance.post<RequestActionResponseDTO>(
    REQUEST_API_URLS.start(requestId),
  );
  return response.data;
}

/**
 * @function postDoneApi
 * @description 요청의 돌봄 진행을 완료한다.
 * @param requestId - 완료할 요청 식별자.
 * @returns Promise<RequestActionResponseDTO> - 서버의 처리 결과.
 */
export async function postDoneApi(
  requestId: RequestId,
): Promise<RequestActionResponseDTO> {
  const response = await axiosInstance.post<RequestActionResponseDTO>(
    REQUEST_API_URLS.complete(requestId),
  );
  return response.data;
}

/**
 * @function postResponseApi
 * @description 대상자의 보류·거절·수락 응답을 전송한다.
 * @param requestId - 응답할 요청 식별자.
 * @param payload - 전송할 응답 상태.
 * @returns Promise<RequestActionResponseDTO> - 서버의 처리 결과.
 */
export async function postResponseApi(
  requestId: RequestId,
  payload: RequestResponseRequestDTO,
): Promise<RequestActionResponseDTO> {
  const response = await axiosInstance.post<RequestActionResponseDTO>(
    REQUEST_API_URLS.respond(requestId),
    payload,
  );
  return response.data;
}
