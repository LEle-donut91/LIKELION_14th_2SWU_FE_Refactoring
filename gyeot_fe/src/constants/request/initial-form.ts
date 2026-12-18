import type { RequestForm } from "@/interfaces/request/form-interface";

/**
 * @constant INITIAL_FORM
 * @description 요청 폼 기본값. 응답기한은 1일이며 나머지 입력값은 비어 있다.
 */
export const INITIAL_FORM: RequestForm = {
  situationId: null,
  situationStartDate: null,
  situationEndDate: null,
  userId: null,
  userName: null,
  isGuardian: null,
  helpType: null,
  startDateTime: null,
  endDateTime: null,
  location: null,
  content: null,
  informationIds: [],
  dueDate: { days: "1" },
};
