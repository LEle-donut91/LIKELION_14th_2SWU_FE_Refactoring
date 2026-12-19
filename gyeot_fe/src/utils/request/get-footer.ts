import { REQUEST_ACTION } from "@/constants/request/enum";
import {
  FOOTER_ACTIONS,
  REQUESTER_FOOTER_CONFIG,
  REQUESTER_FOOTER_KEY,
  ASSIGNEE_FOOTER_CONFIG,
  ASSIGNEE_FOOTER_KEY,
} from "@/constants/request/footer";

import type { FooterConfig } from "@/interfaces/request/footer-interface";

/**
 * @function getAllowedFooter
 * @description 서버가 허용한 동작에 해당하는 푸터 버튼만 남긴다.
 * @param config - 하단 버튼 표시 설정.
 * @param actions - 서버가 허용한 동작 목록.
 * @returns FooterConfig | null
 */
const getAllowedFooter = (
  config: FooterConfig | null | undefined,
  actions: string[],
): FooterConfig | null => {
  if (!config) return null;
  if (config.size !== "small") {
    return actions.includes(FOOTER_ACTIONS[config.action ?? ""])
      ? config
      : null;
  }
  const buttons = (["left", "right"] as const)
    .map((side) => ({
      title: config[`${side}Title`],
      type: config[`${side}Type`],
      action: config[`${side}Action`],
    }))
    .filter((button) => actions.includes(FOOTER_ACTIONS[button.action ?? ""]));
  if (buttons.length === 2) return config;
  return buttons[0] ? { size: "large", ...buttons[0] } : null;
};

/**
 * @function getRequesterFooter
 * @description 허용된 동작의 우선순위에 따라 요청자 푸터를 결정한다.
 * @param actions - 서버가 허용한 동작 목록.
 * @returns FooterConfig | null
 */
export const getRequesterFooter = (actions: string[]): FooterConfig | null => {
  let key: string = REQUESTER_FOOTER_KEY.EDIT;
  if (actions.includes(REQUEST_ACTION.WITHDRAW_PROPOSAL)) {
    key = REQUESTER_FOOTER_KEY.EDIT_WITHDRAW;
  } else if (actions.includes(REQUEST_ACTION.REASSIGN)) {
    key = REQUESTER_FOOTER_KEY.EDIT_ASK_AGAIN;
  } else if (actions.includes(REQUEST_ACTION.COMPLETE)) {
    key = REQUESTER_FOOTER_KEY.DONE;
  } else if (actions.includes(REQUEST_ACTION.DUPLICATE)) {
    key = REQUESTER_FOOTER_KEY.SAME_REQUEST;
  }
  return getAllowedFooter(REQUESTER_FOOTER_CONFIG[key], actions);
};

/**
 * @function getAssigneeFooter
 * @description 허용된 동작과 종료 여부에 따라 담당자 푸터를 결정한다.
 * @param actions - 서버가 허용한 동작 목록.
 * @param isEnded - 요청 종료 여부.
 * @returns FooterConfig | null
 */
export const getAssigneeFooter = (
  actions: string[],
  isEnded = false,
): FooterConfig | null => {
  const key = [
    ASSIGNEE_FOOTER_KEY.CHECK_CHANGE,
    ASSIGNEE_FOOTER_KEY.START,
    ASSIGNEE_FOOTER_KEY.DONE,
    ASSIGNEE_FOOTER_KEY.PAST_SITUATION,
  ].find((key) =>
    actions.includes(FOOTER_ACTIONS[ASSIGNEE_FOOTER_CONFIG[key].action ?? ""]),
  );
  return (
    (key ? ASSIGNEE_FOOTER_CONFIG[key] : null) ??
    (isEnded ? ASSIGNEE_FOOTER_CONFIG[ASSIGNEE_FOOTER_KEY.CONFIRM] : null)
  );
};
