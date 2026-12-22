import Skeleton from "react-loading-skeleton";

import { cn } from "@/utils/cn";

import type { ReactNode } from "react";

/**
 * @interface RequestSummaryProps
 * @description 요청 요약 컴포넌트의 속성.
 * @property isAfterInfo - 정보 전달 후 강조 표시 여부.
 * @property hasBeigeBorder - 베이지색 테두리 표시 여부.
 * @property title - 표시할 제목.
 * @property hasTag - 유형 태그 표시 여부.
 * @property type - 표시 유형.
 * @property infoList - 요약 정보 목록.
 * @property infoList.icon - 항목 아이콘 경로.
 * @property infoList.label - 항목 표시 문구.
 * @property infoList.value - 현재 입력값 또는 선택값.
 * @property message - 표시할 메시지.
 * @property isLoading - 시간·장소를 줄 형태의 Skeleton으로 표시하고 도움 종류 태그를 숨길지 여부.
 */
interface RequestSummaryProps {
  isAfterInfo?: boolean;
  hasBeigeBorder?: boolean;
  title: ReactNode;
  hasTag?: boolean;
  type?: ReactNode;
  infoList?: {
    icon: string;
    label: string;
    value: ReactNode;
  }[];
  message?: ReactNode;
  isLoading?: boolean;
}

/**
 * @function RequestSummary
 * @description 요청 요약을 표시하고, 조회 중에는 도움 종류 태그를 숨기고 시간·장소를 각각 한 줄의 Skeleton으로 표시한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function RequestSummary({
  isAfterInfo,
  hasBeigeBorder,
  title,
  hasTag,
  type,
  infoList, // 부모로부터 infoList 배열을 props로 전달받음
  message,
  isLoading = false,
}: RequestSummaryProps) {
  return (
    <div
      className={cn(
        `bg-base-000 flex flex-col justify-center gap-5 rounded-2xl p-4 [box-shadow:0px_0px_4px_var(--color-box-shadow)] ${
          isAfterInfo
            ? "border border-olive-300 bg-olive-100"
            : hasBeigeBorder
              ? "border-beige-100 border"
              : ""
        }`,
      )}
    >
      <div className="flex items-center">
        <span className="text-title-medium flex-1 text-gray-900">
          {isLoading ? <Skeleton width="65%" /> : title}
        </span>
        {hasTag && !isLoading && (
          <div className="text-base-000 text-caption-medium bg-beige-500 rounded-[999px] p-[4px_8px] text-center">
            {type}
          </div>
        )}
      </div>

      {isLoading ? (
        <div className="text-body-medium flex flex-col gap-2">
          <Skeleton />
          <Skeleton />
        </div>
      ) : (
        infoList && (
          <div className="text-body-medium flex flex-col gap-2 text-gray-900">
            {infoList.map((item, index) => (
              <div className="flex items-center gap-3" key={index}>
                <div className="flex items-center gap-1 text-olive-600">
                  <img
                    alt=""
                    className="h-4 filter-[brightness(0)_saturate(100%)_invert(31%)_sepia(7%)_saturate(3898%)_hue-rotate(47deg)_brightness(89%)_contrast(84%)]"
                    src={item.icon}
                  />
                  <span>{item.label}</span>
                </div>
                <span>{item.value}</span>
              </div>
            ))}
          </div>
        )
      )}

      {(isLoading || message) && (
        <span className="text-body-medium text-gray-700">
          {isLoading ? <Skeleton count={3} /> : message}
        </span>
      )}
    </div>
  );
}

export default RequestSummary;
