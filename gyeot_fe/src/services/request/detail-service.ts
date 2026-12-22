import {
  DISPLAY_STATUS,
  PROPOSAL_INVALIDATION_REASON,
  PROPOSAL_STATUS,
  REQUEST_ACTION,
  REQUEST_STATE,
  RESPONSE_STATUS,
  VIEWER_ROLE,
} from "@/constants/request/enum";
import {
  TARGET_FOOTER_CONFIG,
  TARGET_FOOTER_KEY,
} from "@/constants/request/footer";
import { ASSIGNEE_SAFETY_INFORMATION } from "@/constants/request/request-detail";
import { HELP_TYPE_LABELS } from "@/constants/request/request-form";
import {
  REQUESTER_ORDER_TITLE,
  REQUESTER_USER_STATE_TEXT,
} from "@/constants/request/requester-view";
import {
  TARGET_GUIDE_KEY,
  TARGET_GUIDE_LINES,
} from "@/constants/request/target-view";
import { DUE_DATE_DEFAULT_MINUTES } from "@/constants/request/time";
import { formatCompactDateTimeRange } from "@/utils/date-format";
import {
  getAssigneeFooter,
  getRequesterFooter,
} from "@/utils/request/get-footer";
import {
  getOrderState,
  getRequesterNotices,
  getTargetNotice,
} from "@/utils/request/get-request-detail";
import {
  buildPlaceItem,
  buildScheduleItem,
} from "@/utils/request/info-list-builders";

import type {
  RequestDetailDTO,
  RequestDetailFlags,
  RequestDetailModel,
  RequestDetailResponseDTO,
} from "@/types/request/detail-data";
import type { FooterConfig } from "@/types/request/footer-type";

/**
 * @function getRequestDetailService
 * @description 원본 상세 화면과 동일한 역할·상태·허용 동작 기준으로 조회 응답을 가공한다.
 * @param response - 상세 조회 응답 또는 래퍼를 제거한 데이터.
 * @returns RequestDetailModel - 상세 화면 표시 데이터.
 */
export function getRequestDetailService(
  response: RequestDetailResponseDTO | RequestDetailDTO,
): RequestDetailModel {
  const raw = "data" in response ? response.data : response;
  const actions = raw.actions ?? [];
  const isRequester = raw.viewerRole === VIEWER_ROLE.REQUESTER;
  const isAssignee = raw.viewerRole === VIEWER_ROLE.ASSIGNEE;
  const isTarget = raw.viewerRole === VIEWER_ROLE.TARGET;
  const isEnded =
    raw.status === REQUEST_STATE.CANCELED ||
    raw.status === REQUEST_STATE.EXPIRED;
  const isDoneState = raw.status === REQUEST_STATE.COMPLETED;
  const isProgressState = raw.status === REQUEST_STATE.IN_PROGRESS;
  const isAssignedNoti = raw.displayStatus === DISPLAY_STATUS.NO_ASSIGNEE;
  const isEditPending =
    raw.displayStatus === DISPLAY_STATUS.ACCEPTED &&
    raw.latestProposal?.status === PROPOSAL_STATUS.PENDING;
  const responseStatus = raw.myAssignment?.responseStatus;
  const canRespond =
    isTarget &&
    actions.includes(REQUEST_ACTION.RESPOND) &&
    !raw.myAssignment?.closed &&
    !isEnded;
  const flags: RequestDetailFlags = {
    isAssignedNoti,
    isEditPending,
    isEditInvalid:
      isRequester &&
      (raw.displayStatus === DISPLAY_STATUS.ACCEPTED ||
        raw.displayStatus === DISPLAY_STATUS.IN_PROGRESS) &&
      raw.latestProposal?.status === PROPOSAL_STATUS.INVALIDATED &&
      (raw.latestProposal.invalidationReason ===
        PROPOSAL_INVALIDATION_REASON.DEADLINE_PASSED ||
        raw.latestProposal.invalidationReason ===
          PROPOSAL_INVALIDATION_REASON.REQUEST_STARTED),
    isCancelable: isRequester && actions.includes(REQUEST_ACTION.CANCEL),
    showWithdrawBtn: isAssignee && actions.includes(REQUEST_ACTION.WITHDRAW),
    showChangedNotice: isAssignee && isEditPending,
    showDoneNotice: isAssignee && isDoneState,
    showUserState: isRequester && (isEditPending || isDoneState),
    showUserOrder:
      isRequester &&
      [
        DISPLAY_STATUS.WAITING,
        DISPLAY_STATUS.NO_ASSIGNEE,
        DISPLAY_STATUS.CANCELED,
        DISPLAY_STATUS.EXPIRED,
      ].some((status) => status === raw.displayStatus),
    showProgress: isRequester && isProgressState,
    showMessage: !isRequester || !isProgressState,
    showDueDate: isRequester
      ? raw.displayStatus === DISPLAY_STATUS.WAITING
      : canRespond,
    showHoldBtn: canRespond && responseStatus == null,
  };
  const notice = isTarget ? getTargetNotice(raw) : null;
  const assignments = [...(raw.assignments ?? [])].sort(
    (a, b) => a.order - b.order,
  );
  let footerConfig: FooterConfig | null = null;
  if (isRequester) footerConfig = getRequesterFooter(actions);
  else if (isAssignee)
    footerConfig = getAssigneeFooter(actions, isEnded || isDoneState);
  else if (canRespond) {
    const key =
      responseStatus === RESPONSE_STATUS.CHECK_LATER
        ? TARGET_FOOTER_KEY.CHANGE
        : responseStatus === RESPONSE_STATUS.UNAVAILABLE
          ? TARGET_FOOTER_KEY.CHANGE_TO_ACCEPT
          : TARGET_FOOTER_KEY.RESPOND;
    footerConfig = TARGET_FOOTER_CONFIG[key];
  }
  const guideLines = !isTarget
    ? []
    : notice || raw.myAssignment?.closed
      ? TARGET_GUIDE_LINES[TARGET_GUIDE_KEY.CLOSED]
      : responseStatus === RESPONSE_STATUS.CHECK_LATER ||
          responseStatus === RESPONSE_STATUS.UNAVAILABLE
        ? TARGET_GUIDE_LINES[TARGET_GUIDE_KEY.HOLD]
        : [];
  const deadlineHours =
    raw.responseDeadlineHours ?? DUE_DATE_DEFAULT_MINUTES / 60;
  return {
    role: raw.viewerRole?.toLowerCase() ?? "",
    isRequester,
    isAssignee,
    isTarget,
    situationId: raw.situation?.situationId ?? "",
    situation: raw.situation,
    proposalId: raw.latestProposal?.proposalId ?? "",
    userId: assignments.at(-1)?.target?.userId ?? "",
    initialDueDate: {
      days: String(Math.floor(deadlineHours / 24)),
      hours: String(deadlineHours % 24),
      minutes: "0",
    },
    stepState:
      raw.displayStatus === DISPLAY_STATUS.WAITING ||
      raw.displayStatus === DISPLAY_STATUS.NO_ASSIGNEE
        ? REQUEST_STATE.REQUESTED
        : (raw.displayStatus ?? raw.status),
    requestType:
      HELP_TYPE_LABELS[raw.helpType as keyof typeof HELP_TYPE_LABELS] ?? "",
    userName:
      (isRequester
        ? raw.currentAssignment?.target?.name
        : raw.requester?.name) ?? "",
    message: raw.description ?? "",
    dueDate:
      (isRequester
        ? raw.currentAssignment?.responseDeadline
        : raw.myAssignment?.responseDeadline) ?? "",
    infoList: [
      buildScheduleItem(
        "시간",
        raw.startsAt,
        raw.endsAt,
        formatCompactDateTimeRange,
      ),
      buildPlaceItem(raw.place),
    ],
    userList: assignments.map((assignment, index) => ({
      order: assignment.order,
      userName: assignment.target?.name ?? "",
      state: getOrderState(assignment, raw, index, assignments.length),
    })),
    flags,
    notices: isRequester ? getRequesterNotices(raw, flags) : [],
    notice,
    footerConfig,
    orderTitle:
      isAssignedNoti || isEnded
        ? REQUESTER_ORDER_TITLE.ASK_OTHER
        : REQUESTER_ORDER_TITLE.DEFAULT,
    userStateText: isDoneState
      ? REQUESTER_USER_STATE_TEXT.DONE
      : REQUESTER_USER_STATE_TEXT.EDIT_PENDING,
    safetyInformation:
      ASSIGNEE_SAFETY_INFORMATION[
        raw.status as keyof typeof ASSIGNEE_SAFETY_INFORMATION
      ] ?? "",
    guideLines,
  };
}
