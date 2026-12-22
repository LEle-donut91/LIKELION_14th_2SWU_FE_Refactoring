/**
 * @interface SafetyCardDetailItem
 * @description 안심카드 상세 목록에서 표시할 항목.
 * @property cardTitle - 항목 제목.
 * @property isSensitive - 민감정보 태그 표시 여부.
 * @property firstInfo - 항목의 주요 정보.
 * @property secondInfo - 주요 정보 아래에 표시할 보조 정보.
 */
export interface SafetyCardDetailItem {
  cardTitle: string;
  isSensitive?: boolean;
  firstInfo?: string;
  secondInfo?: string;
}
