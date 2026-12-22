import { useQuery } from "@tanstack/react-query";

import { getRequestTargetsApi } from "@/api/request/target-api";
import { REQUEST_QUERY_KEYS } from "@/constants/request/request-query-key";
import { getRequestTargetsService } from "@/services/request/target-service";

import type { RequestId } from "@/types/request/id-type";

/**
 * @function useRequestTargetsQuery
 * @description 같은 내용 요청의 확인 시점에 refetch로 조회할 후보 쿼리를 준비한다.
 * @param situationId - 진행 중인 상황 식별자. 종료된 상황이면 null.
 * @returns UseQueryResult<RequestTargetModel[], Error> - 수동 후보 조회 결과.
 */
export function useRequestTargetsQuery(situationId: RequestId | null) {
  return useQuery({
    queryKey: REQUEST_QUERY_KEYS.targets(situationId),
    queryFn: ({ signal }) => getRequestTargetsApi(situationId, signal),
    select: getRequestTargetsService,
    enabled: false,
    retry: false,
  });
}
