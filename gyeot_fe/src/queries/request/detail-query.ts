import { useQuery } from "@tanstack/react-query";
import { useEffect, useRef } from "react";
import { toast } from "sonner";

import { getRequestDetailApi } from "@/api/request/detail-api";
import { REQUEST_QUERY_KEYS } from "@/constants/request/request-query-key";
import { getRequestDetailService } from "@/services/request/detail-service";
import { getErrorMessage } from "@/utils/api-error";

import type { RequestId } from "@/types/request/id-type";

/**
 * @function useRequestDetailQuery
 * @description 상세 데이터를 캐시하고, 조회 실패 시 현재 화면을 유지하면서 오류를 토스트로 안내한다.
 * @param requestId - 조회할 요청 식별자.
 * @returns UseQueryResult<RequestDetailModel, Error> - 상세 조회 결과와 로딩·오류 상태.
 */
export function useRequestDetailQuery(requestId: RequestId) {
  const handledError = useRef<{ error: Error; updatedAt: number } | null>(null);
  const query = useQuery({
    queryKey: REQUEST_QUERY_KEYS.detail(requestId),
    queryFn: ({ signal }) => getRequestDetailApi(requestId, signal),
    select: getRequestDetailService,
    enabled: requestId !== "",
  });
  useEffect(() => {
    if (!query.error) {
      handledError.current = null;
      return;
    }
    if (
      query.isFetching ||
      (handledError.current?.error === query.error &&
        handledError.current.updatedAt === query.errorUpdatedAt)
    )
      return;
    handledError.current = {
      error: query.error,
      updatedAt: query.errorUpdatedAt,
    };
    toast(getErrorMessage(query.error));
  }, [query.error, query.errorUpdatedAt, query.isFetching]);
  return query;
}
