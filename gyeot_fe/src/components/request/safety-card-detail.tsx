import type { SafetyCardDetailItem } from "@/types/request/safety-card-detail-type";

/**
 * @interface SafetyCardDetailProps
 * @description 분류별 안심카드 상세 목록의 속성.
 * @property title - 정보 분류 제목.
 * @property cardList - 제목과 주요·보조 정보를 가진 상세 항목 목록.
 */
interface SafetyCardDetailProps {
  title: string;
  cardList: SafetyCardDetailItem[];
}

/**
 * @function SafetyCardDetail
 * @description 분류 제목과 안심카드 상세 항목 및 민감정보 태그를 표시한다.
 * @param props - 정보 분류 제목과 상세 항목 목록.
 * @returns React.JSX.Element - 안심카드 상세 목록.
 */
function SafetyCardDetail({ title, cardList }: SafetyCardDetailProps) {
  return (
    <div className="flex flex-col gap-2">
      <span className="text-body-strong text-gray-900">{title}</span>
      {cardList.map((card, index) => (
        <div
          key={index}
          className="border-opacity-100 bg-base-000 flex items-start justify-between rounded-2xl border px-4 py-3 shadow-[0_0_4px_var(--color-box-shadow)]"
        >
          <div className="flex items-center gap-1.5 pr-4">
            <span className="text-body-strong text-gray-900">
              {card.cardTitle}
            </span>
            {card.isSensitive && (
              <div className="bg-beige-500 text-base-000 text-caption-medium rounded-full px-2 py-1 text-center">
                민감
              </div>
            )}
          </div>
          <div className="flex flex-col items-end gap-1 py-1">
            <span className="text-caption-medium text-gray-900">
              {card.firstInfo}
            </span>
            <span className="text-caption-medium text-gray-500">
              {card.secondInfo}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default SafetyCardDetail;
