import type { RequestId } from "@/types/request/id-type";

/**
 * @interface InformationItem
 * @description 공개 항목 선택과 전달받은 정보 표시에 필요한 값.
 * @property id - 항목 식별자.
 * @property informationId - 정보 식별자.
 * @property informationType - 정보 유형.
 * @property typeName - 유형 표시명.
 * @property title - 표시할 제목.
 * @property label - 항목 표시 문구.
 * @property name - 항목 이름.
 * @property added - 추가된 정보 여부.
 * @property updated - 수정된 정보 여부.
 * @property updatedAt - 마지막 수정 일시.
 */
export interface InformationItem {
  id?: RequestId;
  informationId?: RequestId;
  informationType?: string;
  typeName?: string;
  title?: string;
  label?: string;
  name?: string;
  added?: boolean;
  updated?: boolean;
  updatedAt?: string;
}

/**
 * @interface InformationResponse
 * @description 공개 항목 선택지의 분류별 응답.
 * @property data - 분류별 공개 정보 응답 데이터.
 * @property data.categories - 공개 정보 분류 목록.
 * @property data.categories.items - 해당 분류의 정보 항목 목록.
 */
export interface InformationResponse {
  data?: {
    categories?: {
      items?: InformationItem[];
    }[];
  };
}

/**
 * @interface InformationSelectionOptions
 * @description 선택 상태의 민감정보 포함 여부와 기본 선택 일치 여부 계산에 필요한 값.
 * @property defaultIds - 기본 선택 정보의 식별자 목록.
 * @property sensitiveIds - 민감정보의 식별자 목록.
 */
export interface InformationSelectionOptions {
  defaultIds?: RequestId[];
  sensitiveIds?: RequestId[];
}
