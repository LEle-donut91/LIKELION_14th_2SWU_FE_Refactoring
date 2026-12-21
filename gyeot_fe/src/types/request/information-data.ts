import type { InformationItem } from "@/types/request/information-type";

/**
 * @interface InformationResponseDTO
 * @description 공개 항목 선택지의 분류별 응답.
 * @property data - 분류별 공개 정보 응답 데이터.
 * @property data.categories - 공개 정보 분류 목록.
 * @property data.categories.items - 해당 분류의 정보 항목 목록.
 */
export interface InformationResponseDTO {
  data?: {
    categories?: {
      items?: InformationItem[];
    }[];
  };
}
