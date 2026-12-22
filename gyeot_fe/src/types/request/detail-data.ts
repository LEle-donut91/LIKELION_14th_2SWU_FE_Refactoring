import type { DateTimeInput } from "@/types/request/date-time-type";
import type {
  RequestAssignment,
  RequestDetailState,
  RequestNotice,
  RequestNoticeFlags,
} from "@/types/request/detail-type";
import type { FooterConfig } from "@/types/request/footer-type";
import type { RequestId } from "@/types/request/id-type";
import type { UserOrderItem } from "@/types/request/user-order-type";

/**
 * @interface RequestDetailAssignmentDTO
 * @description 상세 조회 응답에 포함되는 대상자 배정 이력.
 * @property order - 부탁 순서.
 * @property target - 배정 대상자.
 * @property target.userId - 대상자 식별자.
 * @property target.name - 대상자 이름.
 * @property responseDeadline - 응답 기한.
 */
export interface RequestDetailAssignmentDTO extends RequestAssignment {
  order: number;
  target?: { userId?: RequestId; name?: string } | null;
  responseDeadline?: string | null;
}

/**
 * @interface RequestDetailDTO
 * @description 원본 요청 상세 API의 응답 데이터.
 * @property requestId - 요청 식별자.
 * @property viewerRole - 조회자의 역할.
 * @property actions - 서버가 허용한 동작 목록.
 * @property displayStatus - 화면 표시 상태.
 * @property situation - 연결된 상황.
 * @property situation.situationId - 상황 식별자.
 * @property situation.status - 상황 상태.
 * @property situation.startAt - 상황 시작일.
 * @property situation.endAt - 상황 종료일.
 * @property latestProposal - 최신 수정안.
 * @property latestProposal.proposalId - 수정안 식별자.
 * @property latestProposal.status - 수정안 상태.
 * @property latestProposal.invalidationReason - 수정안 무효 사유.
 * @property currentAssignment - 현재 배정 정보.
 * @property myAssignment - 조회자 본인의 배정 정보.
 * @property assignments - 전체 배정 이력.
 * @property requester - 요청자 정보.
 * @property requester.name - 요청자 이름.
 * @property helpType - 도움 종류 코드.
 * @property description - 요청 내용.
 * @property startsAt - 도움 시작 일시.
 * @property endsAt - 도움 종료 일시.
 * @property place - 도움 장소.
 * @property responseDeadlineHours - 응답 기한의 시간 단위 값.
 */
export interface RequestDetailDTO extends RequestDetailState {
  requestId?: RequestId;
  viewerRole?: string;
  actions?: string[];
  displayStatus?: string;
  situation?: {
    situationId?: RequestId;
    status?: string;
    startAt?: string | null;
    endAt?: string | null;
  } | null;
  latestProposal?: {
    proposalId?: RequestId;
    status?: string;
    invalidationReason?: string | null;
  } | null;
  currentAssignment?: RequestDetailAssignmentDTO | null;
  myAssignment?: RequestDetailAssignmentDTO | null;
  assignments?: RequestDetailAssignmentDTO[];
  requester?: { name?: string } | null;
  helpType?: string;
  description?: string | null;
  startsAt?: string | null;
  endsAt?: string | null;
  place?: string | null;
  responseDeadlineHours?: number | null;
}

/**
 * @interface RequestDetailResponseDTO
 * @description 요청 상세 조회 응답의 데이터 래퍼.
 * @property data - 요청 상세 원본 데이터.
 */
export interface RequestDetailResponseDTO {
  data: RequestDetailDTO;
}

/**
 * @interface RequestDetailFlags
 * @description 상세 화면의 역할·상태별 영역 표시 조건.
 * @property isEditPending - 수정 확인 대기 여부.
 * @property isCancelable - 요청 취소 허용 여부.
 * @property showWithdrawBtn - 수락 철회 버튼 표시 여부.
 * @property showChangedNotice - 수정 안내 표시 여부.
 * @property showDoneNotice - 완료 안내 표시 여부.
 * @property showUserState - 대상자 상태 표시 여부.
 * @property showUserOrder - 부탁 순서 표시 여부.
 * @property showProgress - 진행 중 이미지 표시 여부.
 * @property showMessage - 요청 내용 표시 여부.
 * @property showDueDate - 응답 기한 표시 여부.
 * @property showHoldBtn - 보류 버튼 표시 여부.
 */
export interface RequestDetailFlags extends RequestNoticeFlags {
  isEditPending: boolean;
  isCancelable: boolean;
  showWithdrawBtn: boolean;
  showChangedNotice: boolean;
  showDoneNotice: boolean;
  showUserState: boolean;
  showUserOrder: boolean;
  showProgress: boolean;
  showMessage: boolean;
  showDueDate: boolean;
  showHoldBtn: boolean;
}

/**
 * @interface RequestDetailModel
 * @description 요청 상세 화면에서 사용하는 가공된 데이터.
 * @property role - 소문자로 변환한 조회자 역할.
 * @property isRequester - 요청자 여부.
 * @property isAssignee - 담당자 여부.
 * @property isTarget - 대상자 여부.
 * @property stepState - 진행 단계 표시 상태.
 * @property userName - 요약 카드에 표시할 상대 이름.
 * @property requestType - 도움 종류 표시 문구.
 * @property message - 요청 내용.
 * @property dueDate - 응답 기한.
 * @property infoList - 시간·장소 요약 항목.
 * @property infoList.icon - 항목 아이콘 경로.
 * @property infoList.label - 항목 제목.
 * @property infoList.value - 항목 표시 값.
 * @property userList - 부탁 순서 목록.
 * @property flags - 영역 표시 조건.
 * @property notices - 요청자 안내 목록.
 * @property notice - 대상자 안내.
 * @property footerConfig - 하단 버튼 구성.
 * @property orderTitle - 부탁 순서 제목.
 * @property userStateText - 대상자 상태 안내.
 * @property safetyInformation - 전달받은 정보 안내.
 * @property guideLines - 대상자 안내 문구 목록.
 * @property situationId - 연결된 상황 식별자.
 * @property situation - 요청에 연결된 상황 정보.
 * @property proposalId - 철회할 최신 수정안 식별자.
 * @property userId - 마지막으로 요청받은 사용자 식별자.
 * @property initialDueDate - 같은 내용 요청 시 사용할 응답 기한 입력값.
 */
export interface RequestDetailModel {
  role: string;
  isRequester: boolean;
  isAssignee: boolean;
  isTarget: boolean;
  stepState: string;
  userName: string;
  requestType: string;
  message: string;
  dueDate: string;
  infoList: { icon: string; label: string; value: string }[];
  userList: UserOrderItem[];
  flags: RequestDetailFlags;
  notices: RequestNotice[];
  notice: RequestNotice | null;
  footerConfig: FooterConfig | null;
  orderTitle: string;
  userStateText: string;
  safetyInformation: string;
  guideLines: string[];
  situationId: RequestId | "";
  situation: RequestDetailDTO["situation"];
  proposalId: RequestId;
  userId: RequestId;
  initialDueDate: DateTimeInput;
}
