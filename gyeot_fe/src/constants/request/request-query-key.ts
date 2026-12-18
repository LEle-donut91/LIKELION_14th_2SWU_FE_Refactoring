import type { RequestId } from "@/types/request/request-type";
/**
 * @constant REQUEST_QUERY_KEYS
 * @description 요청 데이터 조회 캐시 키 생성 함수. query 훅 자체는 포함하지 않는다.
 */
export const REQUEST_QUERY_KEYS = {
  // 홈 통합 조회 API (GET)
  home: () => ["requestHome"],

  // 대상 후보 조회 (GET)
  targets: (
    situationId: RequestId | null = null,
    requestId: RequestId | null = null,
  ) => ["requestTargets", { situationId, requestId }],

  // 공개 항목 선택지 조회 (GET)
  informationOptions: (
    helpType: string,
    requestId: RequestId | null = null,
  ) => ["requestInformationOptions", { helpType, requestId }],

  // 도움 요청 상세 조회 (GET)
  detail: (requestId: RequestId) => ["requestDetail", String(requestId)],

  // 전달받은 정보 조회 (GET)
  receivedInfo: (requestId: RequestId) => [
    "requestReceivedInfo",
    String(requestId),
  ],
};
