import { useEffect, useRef } from "react";

import { useRequestFormStore } from "@/stores/request/request-form-store";
import { getInitialDueDateForStart } from "@/utils/request/due-date-format";

import type { RequestId } from "@/types/request/id-type";

/**
 * @function useInitialResponseDeadline
 * @description 화면 진입과 시작 일시 변경에만 응답기한 기본값을 적용한다.
 * @param expectedEntryId - 훅이 갱신할 대상 폼의 진입 ID.
 * @param showToast - 안내 토스트를 표시할 함수.
 * @param options - 응답기한 초기화 옵션.
 * @param options.preserveInitial - 최초 진입 시 기존 응답기한을 보존할지 여부.
 * @returns void
 */
export function useInitialResponseDeadline(
  expectedEntryId: RequestId,
  showToast: (message: string) => void,
  options: { preserveInitial?: boolean } = {},
): void {
  const { preserveInitial = false } = options;
  const { entryId, form, setForm } = useRequestFormStore();
  const startKey = JSON.stringify(form.startDateTime);
  const initializedKey = useRef<string | null>(null);

  useEffect(() => {
    if (String(entryId) !== String(expectedEntryId)) return;
    const key = JSON.stringify([entryId, startKey]);
    if (initializedKey.current === key) return;
    const isInitial = initializedKey.current === null;
    initializedKey.current = key;
    if (preserveInitial && (isInitial || !form.startDateTime)) return;
    const current = useRequestFormStore.getState().form;
    const result = getInitialDueDateForStart(current.startDateTime);
    setForm({ ...current, dueDate: result.dueDate });
    if (result.message) showToast(result.message);
  }, [
    entryId,
    expectedEntryId,
    startKey,
    setForm,
    showToast,
    preserveInitial,
    form.startDateTime,
  ]);
}
