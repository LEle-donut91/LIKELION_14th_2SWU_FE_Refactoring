import {
  REQUEST_STATE,
  ASSIGNMENT_CLOSE_REASON,
  NO_ASSIGNEE_REASON,
  RESPONSE_STATUS,
} from "@/constants/request/enum";
import { USER_ORDER_STATE } from "@/constants/request/request-detail";
import {
  CANCEL_NOTICE_CONFIG,
  NO_ASSIGNEE_NOTICE_CONFIG,
  EDIT_INVALID_NOTICE_CONFIG,
} from "@/constants/request/requester-view";
import { TARGET_NOTICE_CONFIG } from "@/constants/request/target-view";

import type {
  RequestDetailState,
  RequestAssignment,
  RequestNoticeFlags,
  RequestNotice,
} from "@/interfaces/request/detail-interface";

/**
 * @function getTargetNotice
 * @description 대상자 화면에서 표시할 종료 안내를 결정한다.
 * @param request - 요청 상세 상태.
 * @param request.status - 요청 진행 상태.
 * @param request.myAssignment - 현재 사용자의 배정 정보.
 * @returns RequestNotice | null
 */
export const getTargetNotice = (
  request: RequestDetailState,
): RequestNotice | null => {
  const { status, myAssignment } = request;
  if (
    myAssignment?.closed &&
    myAssignment.closeReason === ASSIGNMENT_CLOSE_REASON.TARGET_CHANGED
  ) {
    return TARGET_NOTICE_CONFIG[ASSIGNMENT_CLOSE_REASON.TARGET_CHANGED];
  }
  return TARGET_NOTICE_CONFIG[status] ?? null;
};

/**
 * @function getOrderState
 * @description 응답과 종료 사유의 우선순위에 따라 부탁 순서 배지를 결정한다.
 * @param assignment - 대상자의 응답과 종료 상태.
 * @param raw - 요청 상세의 상태 정보.
 * @param index - 현재 항목 순서.
 * @param length - 전체 항목 수.
 * @returns string | null
 */
export const getOrderState = (
  assignment: RequestAssignment,
  raw: RequestDetailState,
  index: number,
  length: number,
): string | null => {
  const { responseStatus, closeReason } = assignment;
  if (responseStatus === RESPONSE_STATUS.UNAVAILABLE)
    return USER_ORDER_STATE.DIFFICULTY;
  if (
    closeReason === ASSIGNMENT_CLOSE_REASON.ACCEPTANCE_WITHDRAWN ||
    (closeReason === ASSIGNMENT_CLOSE_REASON.REQUEST_ENDED &&
      raw.status === REQUEST_STATE.CANCELED)
  ) {
    return USER_ORDER_STATE.CANCEL;
  }
  if (
    closeReason === ASSIGNMENT_CLOSE_REASON.TARGET_CHANGED ||
    (closeReason === ASSIGNMENT_CLOSE_REASON.REQUEST_ENDED &&
      raw.status === REQUEST_STATE.EXPIRED) ||
    (index === length - 1 &&
      raw.noAssigneeReason === NO_ASSIGNEE_REASON.DEADLINE_PASSED)
  ) {
    return USER_ORDER_STATE.EXPIRED;
  }
  if (
    closeReason == null &&
    (responseStatus == null || responseStatus === RESPONSE_STATUS.CHECK_LATER)
  ) {
    return USER_ORDER_STATE.WAITING;
  }
  return null;
};

/**
 * @function getRequesterNotices
 * @description 요청 상태와 표시 조건에 맞는 요청자 안내 목록을 생성한다.
 * @param raw - 요청 상세의 상태 정보.
 * @param flags - 부가 안내 표시 조건.
 * @returns RequestNotice[]
 */
export const getRequesterNotices = (
  raw: RequestDetailState,
  flags: RequestNoticeFlags,
): RequestNotice[] => {
  const notices: RequestNotice[] = [];
  if (
    raw.status === REQUEST_STATE.CANCELED &&
    CANCEL_NOTICE_CONFIG[raw.cancelReason ?? ""]
  ) {
    notices.push({
      key: "cancel",
      ...CANCEL_NOTICE_CONFIG[raw.cancelReason ?? ""],
    });
  }
  if (raw.status === REQUEST_STATE.EXPIRED) {
    notices.push({
      key: "expired",
      title: "만료됨",
      information: "담당자가 없어 요청이 만료됐어요.",
    });
  }
  if (
    flags.isAssignedNoti &&
    NO_ASSIGNEE_NOTICE_CONFIG[raw.noAssigneeReason ?? ""]
  ) {
    notices.push({
      key: "noAssignee",
      ...NO_ASSIGNEE_NOTICE_CONFIG[raw.noAssigneeReason ?? ""],
    });
  }
  if (flags.isEditInvalid)
    notices.push({ key: "editInvalid", ...EDIT_INVALID_NOTICE_CONFIG });
  return notices;
};
