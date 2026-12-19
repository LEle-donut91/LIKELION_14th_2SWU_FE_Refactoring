import { useEffect, useState } from "react";

import { FIXED_DUE_DATE_TOAST_MESSAGE } from "@/constants/request/message";
import {
  MS_PER_MINUTE,
  START_MIN_LEAD_MINUTES,
} from "@/constants/request/time";
import { useRequestFormStore } from "@/stores/request/request-form-store";
import { toDateFromInput } from "@/utils/request/date-time-format";
import { isDueDateFixed } from "@/utils/request/due-date-format";

import type { RequestId } from "@/types/request/id-type";

/**
 * @function useLiveDueDateFixed
 * @description 1시간 경계·탭 복귀·시각 변경을 반영해 응답기한 고정 상태를 갱신한다.
 * @param expectedEntryId - 훅이 갱신할 대상 폼의 진입 ID.
 * @param showToast - 안내 토스트를 표시할 함수.
 * @returns boolean
 */
export function useLiveDueDateFixed(
  expectedEntryId: RequestId,
  showToast: (message: string) => void,
): boolean {
  const { entryId, form, setForm } = useRequestFormStore();
  const [now, setNow] = useState(() => new Date());
  const startKey = JSON.stringify(form.startDateTime);

  useEffect(() => {
    if (entryId !== expectedEntryId) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let wasFixed: boolean | null = null;
    const refresh = () => {
      clearTimeout(timer);
      const currentTime = new Date();
      setNow(currentTime);
      const current = useRequestFormStore.getState().form;
      const fixed = isDueDateFixed(current.startDateTime, currentTime);
      // 최초 진입 안내는 초기화 훅이 담당하고, 시간 경과로 잠길 때만 알린다.
      if (wasFixed === false && fixed) showToast(FIXED_DUE_DATE_TOAST_MESSAGE);
      wasFixed = fixed;
      if (fixed) {
        if (current.dueDate !== null) setForm({ ...current, dueDate: null });
        return;
      }
      const start = toDateFromInput(current.startDateTime);
      if (start) {
        const remaining =
          start.getTime() -
          currentTime.getTime() -
          START_MIN_LEAD_MINUTES * MS_PER_MINUTE;
        timer = setTimeout(
          refresh,
          Math.min(Math.max(remaining + 1, 1), 60_000),
        );
      }
    };
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [entryId, expectedEntryId, startKey, setForm, showToast]);

  return isDueDateFixed(form.startDateTime, now);
}
