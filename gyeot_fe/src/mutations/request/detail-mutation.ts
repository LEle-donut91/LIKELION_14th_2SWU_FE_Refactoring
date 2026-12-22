import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { useRef } from "react";
import { toast } from "sonner";

import {
  postAcceptWithdrawApi,
  postCancelApi,
  postDoneApi,
  postEditWithdrawApi,
  postResponseApi,
  postStartApi,
} from "@/api/request/action-api";
import { REQUEST_QUERY_KEYS } from "@/constants/request/request-query-key";
import { HOME_ROUTES } from "@/constants/route";
import { getErrorMessage } from "@/utils/api-error";

import type {
  RequestActionResponseDTO,
  RequestResponseRequestDTO,
} from "@/types/request/action-data";
import type { RequestId } from "@/types/request/id-type";
import type { QueryClient } from "@tanstack/react-query";

/**
 * @function invalidateRequestQueries
 * @description 요청 상세와 해당 요청의 공개 정보 선택지를 갱신한다.
 * @param queryClient - 캐시를 관리하는 QueryClient.
 * @param requestId - 변경이 반영된 요청 식별자.
 * @returns Promise<void[]> - 관련 조회의 갱신 완료 결과.
 */
function invalidateRequestQueries(
  queryClient: QueryClient,
  requestId: RequestId,
): Promise<void[]> {
  return Promise.all([
    queryClient.invalidateQueries({
      queryKey: REQUEST_QUERY_KEYS.detail(requestId),
      refetchType: "all",
    }),
    queryClient.invalidateQueries({
      predicate: ({ queryKey }) => {
        const params = queryKey[1];
        return (
          queryKey[0] === "requestInformationOptions" &&
          params != null &&
          typeof params === "object" &&
          "requestId" in params &&
          params.requestId != null &&
          String(params.requestId) === String(requestId)
        );
      },
      refetchType: "all",
    }),
  ]);
}

/**
 * @function useRequestDetailMutations
 * @description 상세 화면의 변경 요청을 실행하고, 성공 시 관련 조회를 갱신하며 실패 시 서버 메시지만 안내한다.
 * @param requestId - 변경할 요청 식별자.
 * @returns object - 취소·철회·시작·완료·응답 함수와 처리 중 상태.
 */
export function useRequestDetailMutations(requestId: RequestId) {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const pending = useRef(false);
  const onSuccess = async (result: RequestActionResponseDTO) => {
    if (result?.message) toast(result.message);
    await invalidateRequestQueries(queryClient, requestId);
  };
  const onError = (error: unknown) => {
    const message = getErrorMessage(error, "");
    if (message) toast(message);
  };
  const onSettled = () => {
    pending.current = false;
  };
  const options = { onError, onSettled, retry: false, throwOnError: false };
  const cancelMutation = useMutation({
    ...options,
    mutationFn: () => postCancelApi(requestId),
    onSuccess,
  });
  const withdrawAcceptanceMutation = useMutation({
    ...options,
    mutationFn: () => postAcceptWithdrawApi(requestId),
    onSuccess: async (result) => {
      await onSuccess(result);
      await navigate({ to: HOME_ROUTES.INDEX, replace: true });
    },
  });
  const withdrawProposalMutation = useMutation({
    ...options,
    mutationFn: (proposalId: RequestId) =>
      postEditWithdrawApi(requestId, proposalId),
    onSuccess,
  });
  const startMutation = useMutation({
    ...options,
    mutationFn: () => postStartApi(requestId),
    onSuccess,
  });
  const doneMutation = useMutation({
    ...options,
    mutationFn: () => postDoneApi(requestId),
    onSuccess,
  });
  const respondMutation = useMutation({
    ...options,
    mutationFn: (response: RequestResponseRequestDTO["response"]) =>
      postResponseApi(requestId, { response }),
    onSuccess,
  });
  const run = (action: () => void) => {
    if (pending.current) return;
    pending.current = true;
    action();
  };
  return {
    cancelRequest: () => run(() => cancelMutation.mutate()),
    withdrawAcceptance: () => run(() => withdrawAcceptanceMutation.mutate()),
    withdrawProposal: (proposalId: RequestId) => {
      if (proposalId === "") return;
      run(() => withdrawProposalMutation.mutate(proposalId));
    },
    startCare: () => run(() => startMutation.mutate()),
    completeCare: () => run(() => doneMutation.mutate()),
    respondToRequest: (response: RequestResponseRequestDTO["response"]) =>
      run(() => respondMutation.mutate(response)),
    isPending:
      cancelMutation.isPending ||
      withdrawAcceptanceMutation.isPending ||
      withdrawProposalMutation.isPending ||
      startMutation.isPending ||
      doneMutation.isPending ||
      respondMutation.isPending,
  };
}
