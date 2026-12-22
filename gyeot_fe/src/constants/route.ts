/**
 * Link의 to, navigate의 to에 사용하는 경로를 도메인별로 관리합니다.
 * as const는 경로를 일반 string이 아닌 문자열 리터럴 타입으로 유지합니다.
 *
 * 화면 이동 시 아래 상수를 사용합니다.
 * 만약 라우트 경로를 수정해야 하는 경우, routes/의 파일 구조와 아래 상수를 함께 수정하세요.
 *
 */

/** 최상위 진입 화면. __root.tsx는 공통 레이아웃이며 별도 URL이 없습니다. */
export const ROOT_ROUTES = {
  INDEX: "/",
} as const;

/** 홈 화면 경로. */
export const HOME_ROUTES = {
  INDEX: "/home",
} as const;

/** 요청 화면 경로. 각 경로의 $id는 요청 식별자입니다. */
export const REQUEST_ROUTES = {
  INDEX: "/request/$id",
  ASK_AGAIN: "/request/ask-again/$id",
  ASSIGNEE_RECONFIRM: "/request/assignee-reconfirm/$id",
  DETAIL: "/request/detail/$id",
  EDIT_CHECK: "/request/edit-check/$id",
  EDIT_FORM: "/request/edit-form/$id",
  INFO_PREVIEW: "/request/info-preview/$id",
  RECEIVED_INFO: "/request/received-info/$id",
  SEND: "/request/send/$id",
} as const;

/** 카드 조회, 편집 및 공유 화면 경로. */
export const CARD_ROUTES = {
  INDEX: "/card",
  BASIC: "/card/basic",
  CONTACT: "/card/contact",
  HEALTH: "/card/health",
  LIFE: "/card/life",
  MESSAGE: "/card/message",
  SHARE: "/card/share",
} as const;

/** 관계 및 초대 화면 경로. $token은 초대 토큰입니다. */
export const RELATION_ROUTES = {
  INDEX: "/relation",
  ACQUAINTANCE_DETAIL: "/relation/acquaintance-detail",
  ACQUAINTANCE_INVITE: "/relation/acquaintance-invite",
  ACQUAINTANCE_SHARED: "/relation/acquaintance-shared",
  GUARDIAN_REQUEST: "/relation/guardian-request",
  INVITATIONS: "/relation/invitations/$token",
  RECEIVED_GUARDIAN: "/relation/received-guardian",
  RECEIVED_INVITE: "/relation/received-invite",
  RELEASE: "/relation/release",
  REVERSE_INVITE: "/relation/reverse-invite",
} as const;

/** 현재 상황과 과거 상황 화면 경로. */
export const SITUATION_ROUTES = {
  INDEX: "/situation",
  CREATE: "/situation/create",
  DETAIL: "/situation/detail",
  LEAVE: "/situation/leave",
  MANAGE: "/situation/manage",
  PAST: "/situation/past",
  PAST_DETAIL: "/situation/past/detail",
} as const;
