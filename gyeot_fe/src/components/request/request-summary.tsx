import { cn } from "@/utils/shared/cn";

import type { RequestSummaryProps } from "@/interfaces/request/request-summary-interface";

function RequestSummary({
  isAfterInfo,
  hasBeigeBorder,
  title,
  hasTag,
  type,
  infoList, // 부모로부터 infoList 배열을 props로 전달받음
  message,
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
        <span className="text-title-medium flex-1 text-gray-900">{title}</span>
        {hasTag && (
          <div className="bg-beige-500 text-base-000 text-caption-medium rounded-[999px] p-[4px_8px] text-center">
            {type}
          </div>
        )}
      </div>

      {infoList && (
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
      )}

      {message && (
        <span className="text-body-medium text-gray-700">{message}</span>
      )}
    </div>
  );
}

export default RequestSummary;
