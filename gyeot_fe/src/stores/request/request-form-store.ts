import { create } from "zustand";

import { INITIAL_FORM } from "@/constants/request/initial-form";

import type { RequestFormStore } from "@/interfaces/request/request-form-store-interface";

/**
 * @function useRequestFormStore
 * @description 요청 화면 사이에서 입력값과 공개 항목 선택 상태를 공유하는 Zustand 훅.
 * @param selector - 구독할 상태나 함수를 선택하는 함수.
 * @returns selector가 선택한 상태 또는 함수. 생략하면 스토어 전체 상태.
 */
export const useRequestFormStore = create<RequestFormStore>((set) => ({
  entryId: null,
  form: {
    ...INITIAL_FORM,
    informationIds: [],
    dueDate: { ...INITIAL_FORM.dueDate },
  },
  informationSelectionKey: null,

  /**
   * @function initForm
   * @description 새 진입 ID와 초기값으로 폼을 초기화한다.
   * @param entryId - 진입한 상황 또는 요청 ID.
   * @param initialValues - 기본값에 덮어쓸 입력값.
   * @returns void
   */
  initForm: (entryId, initialValues = {}) =>
    set({
      entryId,
      form: {
        ...INITIAL_FORM,
        informationIds: [],
        dueDate: { ...INITIAL_FORM.dueDate },
        ...initialValues,
      },
      informationSelectionKey: null,
    }),

  /**
   * @function changeSituation
   * @description 상황과 기간을 변경하고 이전 요청 대상 선택을 해제한다.
   * @param situation - 선택한 상황의 ID와 시작·종료일.
   * @returns void
   */
  changeSituation: ({ id, startDate = null, endDate = null }) =>
    set((state) => ({
      entryId: id,
      informationSelectionKey: null,
      form: {
        ...state.form,
        situationId: id,
        situationStartDate: startDate,
        situationEndDate: endDate,
        userId: null,
        userName: null,
        isGuardian: null,
      },
    })),

  /**
   * @function changeUser
   * @description 요청 대상의 ID·이름·보호자 여부를 변경한다.
   * @param user - 선택한 사용자 정보.
   * @returns void
   */
  changeUser: ({ id, userName = null, isGuardian = null }) =>
    set((state) => ({
      form: { ...state.form, userId: id, userName, isGuardian },
    })),

  /**
   * @function initInformationSelection
   * @description 도움 종류와 요청 ID가 바뀔 때만 기본 공개 항목을 적용한다. 같은 조건의 사용자 선택은 유지한다.
   * @param selection - 도움 종류, 요청 ID, 기본 선택 ID 목록.
   * @returns void
   */
  initInformationSelection: ({ helpType, requestId, informationIds }) =>
    set((state) => {
      const key = JSON.stringify([helpType, requestId ?? null]);
      if (state.informationSelectionKey === key) return state;
      return {
        informationSelectionKey: key,
        form: { ...state.form, informationIds },
      };
    }),

  /**
   * @function setForm
   * @description 입력값 객체 또는 이전 입력값을 받는 함수로 폼을 갱신한다.
   * @param updater - 새 폼 또는 새 폼을 반환하는 함수.
   * @returns void
   */
  setForm: (updater) =>
    set((state) => ({
      form: typeof updater === "function" ? updater(state.form) : updater,
    })),

  /**
   * @function resetForm
   * @description 요청 완료 또는 취소 시 폼과 선택 조건을 초기화한다.
   * @returns void
   */
  resetForm: () =>
    set({
      entryId: null,
      form: {
        ...INITIAL_FORM,
        informationIds: [],
        dueDate: { ...INITIAL_FORM.dueDate },
      },
      informationSelectionKey: null,
    }),
}));
