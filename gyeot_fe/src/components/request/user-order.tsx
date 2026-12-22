import Skeleton from "react-loading-skeleton";

import {
  USER_ORDER_STATE,
  USER_ORDER_STATE_TEXT,
} from "@/constants/request/request-detail";

import type { UserOrderItem } from "@/types/request/user-order-type";

/**
 * @interface UserOrderProps
 * @description 부탁 순서 카드 목록의 속성.
 * @property title - 목록 제목.
 * @property orderList - 부탁 순서대로 표시할 사용자 목록.
 * @property isLoading - 목록 제목과 각 카드의 원형·한 줄 Skeleton을 표시하고 우측 배지를 숨길지 여부.
 */
interface UserOrderProps {
  title: string;
  orderList: UserOrderItem[];
  isLoading?: boolean;
}

/**
 * @function UserOrder
 * @description 부탁 순서와 응답·종료 배지를 표시하고, 조회 중에는 카드마다 원형과 한 줄 Skeleton만 표시한다.
 * @param props - 목록 제목과 순서별 사용자 정보.
 * @returns React.JSX.Element - 부탁 순서 카드 목록.
 */
function UserOrder({ title, orderList, isLoading = false }: UserOrderProps) {
  const items = isLoading
    ? Array.from({ length: 3 }, (_, index) => ({
        order: index + 1,
        userName: "",
        state: null,
      }))
    : orderList;
  return (
    <div className="flex flex-col">
      <span className="text-title-medium pb-5 text-gray-900">
        {isLoading ? <Skeleton width="35%" /> : title}
      </span>
      <div className="flex flex-col gap-3">
        {items.map((item) => {
          const stateText = item.state
            ? USER_ORDER_STATE_TEXT[item.state] || item.state
            : null;

          return (
            <div
              key={item.order}
              className="border-opacity-100 bg-base-000 flex items-center justify-between gap-5 rounded-2xl border p-4 shadow-[0_0_4px_var(--color-box-shadow)]"
            >
              <div
                className={`flex items-center gap-2 ${isLoading ? "min-w-0 flex-1" : ""}`}
              >
                <div className="text-caption-medium box-border w-5 rounded-full bg-gray-100 p-0.5 text-center text-gray-700">
                  {isLoading ? (
                    <Skeleton circle width={16} height={16} />
                  ) : (
                    item.order
                  )}
                </div>
                <span
                  className={`text-body-strong text-gray-900 ${isLoading ? "min-w-0 flex-1" : ""}`}
                >
                  {isLoading ? <Skeleton /> : item.userName}
                </span>
              </div>
              {!isLoading && stateText && (
                <div
                  className={`text-caption-medium rounded-full px-2 py-1 text-center ${item.state === USER_ORDER_STATE.EXPIRED ? "bg-beige-100 text-gray-900" : "bg-beige-500 text-base-000"}`}
                >
                  {stateText}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default UserOrder;
