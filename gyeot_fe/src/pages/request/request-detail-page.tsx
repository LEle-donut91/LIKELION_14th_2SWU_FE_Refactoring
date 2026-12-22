import { useNavigate, useParams, useRouter } from "@tanstack/react-router";
import { Fragment, useRef, useState } from "react";
import { toast } from "sonner";

import DefaultModal from "@/components/layout/default-modal";
import GetApiFallback from "@/components/layout/get-api-fallback";
import LargeFooter from "@/components/layout/large-footer";
import MutationSpinner from "@/components/layout/mutation-spinner";
import SmallFooter from "@/components/layout/small-footer";
import SubPageHeader from "@/components/layout/sub-page-header";
import DueDateState from "@/components/request/due-date-state";
import RequestState from "@/components/request/request-state";
import RequestStep from "@/components/request/request-step";
import RequestSummary from "@/components/request/request-summary";
import SafetyCardGroup from "@/components/request/safety-card-group";
import UserOrder from "@/components/request/user-order";
import UserState from "@/components/request/user-state";
import { RESPONSE_STATUS, SITUATION_STATUS } from "@/constants/request/enum";
import { REQUESTER_CANCEL_BTN_TITLE } from "@/constants/request/requester-view";
import {
  HOME_ROUTES,
  REQUEST_ROUTES,
  SITUATION_ROUTES,
} from "@/constants/route";
import { useRequestDetailMutations } from "@/mutations/request/detail-mutation";
import { useRequestDetailQuery } from "@/queries/request/detail-query";
import { useRequestTargetsQuery } from "@/queries/request/target-query";
import { useRequestFormStore } from "@/stores/request/request-form-store";
import { getErrorMessage } from "@/utils/api-error";

import type { RequestTargetModel } from "@/types/request/target-data";

/**
 * @function RequestDetailPage
 * @description 역할별 요청 상세와 조회 상태를 표시하고, 변경 API 및 같은 내용 요청 동작을 연결한다.
 * @returns React.JSX.Element - 요청 상세 페이지.
 */
export default function RequestDetailPage() {
  const { id } = useParams({ from: REQUEST_ROUTES.DETAIL });
  const navigate = useNavigate();
  const router = useRouter();
  const {
    data: detail,
    isError,
    isFetching,
    refetch,
  } = useRequestDetailQuery(id);
  const [modal, setModal] = useState<
    "cancel" | "withdraw" | "sameRequest" | null
  >(null);
  const {
    cancelRequest,
    withdrawAcceptance,
    withdrawProposal,
    startCare,
    completeCare,
    respondToRequest,
    isPending,
  } = useRequestDetailMutations(id);
  const initForm = useRequestFormStore((state) => state.initForm);
  const activeSituationId =
    detail?.situation?.status === SITUATION_STATUS.ACTIVE
      ? detail.situationId
      : null;
  const { refetch: refetchTargets } = useRequestTargetsQuery(activeSituationId);
  const duplicating = useRef(false);
  const [isDuplicating, setDuplicating] = useState(false);
  const handleSameConfirm = async () => {
    if (!detail || duplicating.current) return;
    duplicating.current = true;
    setDuplicating(true);
    try {
      let targets: RequestTargetModel[] = [];
      if (activeSituationId != null) {
        const result = await refetchTargets();
        if (!result.isSuccess) {
          const message = getErrorMessage(result.error, "");
          if (message) toast(message);
          setModal(null);
          return;
        }
        targets = result.data;
      }
      const target = targets.find(
        (item) => String(item.id) === String(detail.userId),
      );
      const entryId = activeSituationId ?? "new";
      initForm(entryId, {
        situationId: activeSituationId,
        situationStartDate:
          activeSituationId != null
            ? (detail.situation?.startAt ?? null)
            : null,
        situationEndDate:
          activeSituationId != null ? (detail.situation?.endAt ?? null) : null,
        userId: target?.id ?? null,
        userName: target?.userName ?? null,
        isGuardian: target?.isGuardian ?? null,
        dueDate: detail.initialDueDate,
      });
      setModal(null);
      await navigate({
        to: REQUEST_ROUTES.INDEX,
        params: { id: String(entryId) },
      });
    } finally {
      duplicating.current = false;
      setDuplicating(false);
    }
  };
  const handleBack = () => {
    if (router.history.canGoBack()) router.history.back();
    else void navigate({ to: HOME_ROUTES.INDEX, replace: true });
  };
  const actions: Record<string, () => void> = {
    confirm: handleBack,
    edit: () => {
      void navigate({ to: REQUEST_ROUTES.EDIT_FORM, params: { id } });
    },
    askAgain: () => {
      void navigate({
        to: REQUEST_ROUTES.ASK_AGAIN,
        params: { id },
        search: (previous) => ({ ...previous, from: "detail" }),
      });
    },
    checkChange: () => {
      void navigate({ to: REQUEST_ROUTES.ASSIGNEE_RECONFIRM, params: { id } });
    },
    pastSituation: () => {
      void navigate({
        to: SITUATION_ROUTES.PAST_DETAIL,
        replace: true,
        state: (previous) => ({
          ...previous,
          situationId: detail?.situationId,
        }),
      });
    },
    withdraw: () => setModal("withdraw"),
    sameRequest: () => setModal("sameRequest"),
    withdrawProposal: () => {
      if (detail) withdrawProposal(detail.proposalId);
    },
    done: completeCare,
    start: startCare,
    refuse: () => respondToRequest(RESPONSE_STATUS.UNAVAILABLE),
    accept: () => respondToRequest(RESPONSE_STATUS.AVAILABLE),
    changeToRefuse: () => respondToRequest(RESPONSE_STATUS.UNAVAILABLE),
    changeToAccept: () => respondToRequest(RESPONSE_STATUS.AVAILABLE),
  };
  const flags = detail?.flags;
  const rightText = flags?.isCancelable
    ? REQUESTER_CANCEL_BTN_TITLE
    : flags?.showWithdrawBtn
      ? "철회"
      : flags?.showHoldBtn
        ? "보류"
        : undefined;
  const handleHeaderClick = () => {
    if (flags?.isCancelable) setModal("cancel");
    else if (flags?.showWithdrawBtn) setModal("withdraw");
    else if (flags?.showHoldBtn) respondToRequest(RESPONSE_STATUS.CHECK_LATER);
  };
  const footer = detail?.footerConfig;
  const modalTitle =
    modal === "cancel"
      ? "요청 취소"
      : modal === "withdraw"
        ? "수락 철회"
        : "같은 내용 요청";
  const modalDescription =
    modal === "cancel"
      ? "담당자에게 취소가 전달되고, 정보 접근 권한이 바로 회수돼요. 취소하는 경우, 이전 상태로 돌아올 수 없어요."
      : modal === "withdraw"
        ? "철회 시 전달받은 정보가 모두 회수되며, 수락 상태로 돌아올 수 없습니다."
        : "내용을 복제하여 같은 내용으로 새로운 요청을 만들까요?";

  return (
    <div className="bg-gray-050 flex min-h-full w-full flex-col">
      <SubPageHeader
        title={detail?.isTarget ? "받은 요청" : "요청 상세"}
        rightText={rightText}
        onRightTextClick={handleHeaderClick}
      />
      <MutationSpinner isPending={isPending} />
      {isError ? (
        <GetApiFallback onRetry={refetch} isRetrying={isFetching} />
      ) : !detail ? (
        <div
          role="status"
          aria-label="요청 상세 불러오는 중"
          className="flex flex-1 flex-col px-4 pt-4 pb-16"
        >
          <span className="sr-only">요청 상세를 불러오고 있어요.</span>
          <div aria-hidden="true">
            <div className="mb-12">
              <RequestStep isLoading isRequester state="" />
            </div>
            <RequestSummary isLoading hasBeigeBorder title="" hasTag />
            <div className="mt-4">
              <DueDateState isLoading isResponse title="" dueDate="" />
            </div>
            <div className="mt-12">
              <UserOrder isLoading title="" orderList={[]} />
            </div>
          </div>
        </div>
      ) : (
        <>
          <main
            className={`flex flex-1 flex-col px-4 pt-4 pb-16 ${detail.isRequester ? "" : "gap-4"}`}
          >
            {!detail.isTarget && (
              <div className={detail.isAssignee ? "mb-8" : "mb-12"}>
                <RequestStep
                  isRequester={detail.isRequester}
                  state={detail.stepState}
                />
              </div>
            )}
            {detail.notices.map(({ key, title, information }) => (
              <div className="mb-4" key={key}>
                <RequestState title={title} information={information} />
              </div>
            ))}
            {detail.isAssignee && flags?.showChangedNotice && (
              <RequestState
                isAssignee
                title="요청 수정"
                information="수정된 정보를 확인해 주세요."
              />
            )}
            {detail.notice && (
              <RequestState
                title={detail.notice.title}
                information={detail.notice.information}
              />
            )}
            <RequestSummary
              isAfterInfo={false}
              hasBeigeBorder
              title={
                detail.isRequester
                  ? `To. ${detail.userName}`
                  : `${detail.userName}님의 요청`
              }
              hasTag
              type={detail.requestType}
              infoList={detail.infoList}
              message={
                detail.isRequester && !flags?.showMessage
                  ? undefined
                  : detail.message
              }
            />
            {flags?.showDueDate && (
              <div className={detail.isRequester ? "mt-4" : ""}>
                <DueDateState
                  isResponse
                  isDeadline
                  title="응답 기한"
                  dueDate={detail.dueDate}
                />
              </div>
            )}
            {detail.isAssignee && (
              <SafetyCardGroup
                title="전달받은 정보"
                information={detail.safetyInformation}
                onClick={() => {
                  void navigate({
                    to: REQUEST_ROUTES.RECEIVED_INFO,
                    params: { id },
                  });
                }}
              />
            )}
            {detail.isAssignee && flags?.showDoneNotice && (
              <p className="text-body-small mt-12 text-center text-gray-700">
                완료된 요청은 다시 열 수 없어요
              </p>
            )}
            {detail.isRequester && flags?.showUserState && (
              <div className="mt-4">
                <UserState
                  userName={detail.userName}
                  userState={detail.userStateText}
                />
              </div>
            )}
            {detail.isRequester && flags?.showUserOrder && (
              <div className="mt-12">
                <UserOrder
                  title={detail.orderTitle}
                  orderList={detail.userList}
                />
              </div>
            )}
            {detail.isRequester && flags?.showProgress && (
              <div className="mt-8 flex flex-col items-center gap-6 text-center text-olive-900">
                <div className="relative flex w-full justify-center">
                  <div
                    aria-hidden="true"
                    className="absolute top-0 h-51 w-66 bg-olive-200 mask-[url('/icons/iconResGradientRadial.svg')] mask-size-[100%_100%] mask-center mask-no-repeat"
                  />
                  <img
                    src="/images/resImgWith.png"
                    alt=""
                    className="relative h-48 w-60"
                  />
                </div>
                <p className="text-display-small">
                  {detail.userName}님과 요청사항을 진행 중이에요.
                  <br />
                  종료 시간은 늦출 수 없어요.
                </p>
              </div>
            )}
            {detail.guideLines.length > 0 && (
              <p className="text-body-small mt-8 text-center text-gray-700">
                {detail.guideLines.map((line, index) => (
                  <Fragment key={line}>
                    {index > 0 && <br />}
                    {line}
                  </Fragment>
                ))}
              </p>
            )}
          </main>
          {footer && (
            <div className="bg-gray-050 sticky bottom-0 z-10 [&>footer]:static [&>footer]:w-full">
              {footer.size === "small" ? (
                <SmallFooter
                  leftTitle={footer.leftTitle ?? ""}
                  rightTitle={footer.rightTitle ?? ""}
                  leftType={footer.leftType}
                  rightType={footer.rightType}
                  leftOnClick={actions[footer.leftAction ?? ""]}
                  rightOnClick={actions[footer.rightAction ?? ""]}
                />
              ) : (
                <LargeFooter
                  title={footer.title ?? ""}
                  type={footer.type === "tertiary" ? "secondary" : footer.type}
                  onClick={actions[footer.action ?? ""]}
                />
              )}
            </div>
          )}
          {modal && (
            <DefaultModal
              modalOpen
              setModalOpen={(open) => {
                if (!open) setModal(null);
              }}
              title={modalTitle}
              description={modalDescription}
              cancelTxt={modal === "cancel" ? "돌아가기" : "취소"}
              confirmTxt={
                modal === "cancel"
                  ? "요청 취소"
                  : modal === "withdraw"
                    ? "철회"
                    : "복제 요청"
              }
              isConfirmDisabled={isDuplicating}
              onConfirmClick={() => {
                if (modal === "sameRequest") {
                  void handleSameConfirm();
                  return;
                }
                setModal(null);
                if (modal === "cancel") cancelRequest();
                else if (modal === "withdraw") withdrawAcceptance();
              }}
            />
          )}
        </>
      )}
    </div>
  );
}
