import type {
  RequestUser,
  RequestSituation,
} from "@/interfaces/request/selection-interface";
import type { DateTimeInput } from "@/types/request/date-time-type";
import type { RequestId } from "@/types/request/id-type";

/**
 * @function getSelectedUser
 * @description 문자열·숫자 ID를 문자열로 비교해 선택한 사용자를 찾는다.
 * @param users - 선택 가능한 사용자 목록.
 * @param userId - 선택한 사용자 ID.
 * @returns RequestUser | undefined - 선택한 사용자. 없으면 undefined.
 */
export const getSelectedUser = (
  users: RequestUser[] | null | undefined,
  userId: RequestId | null | undefined,
) => users?.find((item) => String(item.id) === String(userId));

/**
 * @function getSelectedSituation
 * @description 문자열·숫자 ID를 문자열로 비교해 선택한 상황을 찾는다.
 * @param situations - 선택 가능한 상황 목록.
 * @param situationId - 선택한 상황 ID.
 * @returns RequestSituation | undefined - 선택한 상황. 없으면 undefined.
 */
export const getSelectedSituation = (
  situations: RequestSituation[] | null | undefined,
  situationId: RequestId | null | undefined,
) => situations?.find((item) => String(item.id) === String(situationId));

/**
 * @function getSelectedSituationText
 * @description 선택한 상황 제목 또는 기본 안내 문구를 반환한다.
 * @param situation - 선택 가능한 상황 목록.
 * @param situationId - 선택한 상황 ID.
 * @returns string - 상황 제목 또는 선택 안내.
 */
export const getSelectedSituationText = (
  situation: RequestSituation[] | null | undefined,
  situationId: RequestId | null | undefined,
) => {
  const selectedSituation = getSelectedSituation(situation, situationId);
  return selectedSituation?.title || "선택"; // 없으면 "선택" 출력
};

/**
 * @function getSelectedUserText
 * @description 선택한 사용자 이름 또는 기본 안내 문구를 반환한다.
 * @param user - 선택 가능한 사용자 목록.
 * @param userId - 선택한 사용자 ID.
 * @returns string - 사용자 이름 또는 선택 안내.
 */
export const getSelectedUserText = (
  user: RequestUser[] | null | undefined,
  userId: RequestId | null | undefined,
) => {
  const selectedUser = getSelectedUser(user, userId);
  return selectedUser?.userName || "한 명 선택"; // 없으면 "한 명 선택" 출력
};

/**
 * @function getSelectedUserInfo
 * @description 선택한 사용자의 이름과 보호자 여부에 따른 역할을 반환한다.
 * @param users - 선택 가능한 사용자 목록.
 * @param userId - 선택한 사용자 ID.
 * @returns 사용자 이름(userName)과 역할(userPart)을 가진 객체.
 */
export const getSelectedUserInfo = (
  users: RequestUser[] | null | undefined,
  userId: RequestId | null | undefined,
) => {
  const selectedUser = getSelectedUser(users, userId);
  return {
    userName: selectedUser?.userName ?? "",
    userPart: selectedUser?.isGuardian ? "보호자" : "나의 사람",
  };
};

/**
 * @function getDateTimeText
 * @description 날짜·시간 입력값을 YY/MM/DD HH:mm 문자열로 표시한다.
 * @param dateTimeObj - 표시할 날짜·시간 입력값.
 * @returns string - YY/MM/DD HH:mm 형식 또는 선택 안내.
 */
export const getDateTimeText = (
  dateTimeObj: DateTimeInput | null | undefined,
) => {
  // 없으면 "선택" 출력
  if (!dateTimeObj) return "선택";
  const { year, month, day, hour, minute } = dateTimeObj;

  // 월, 일, 시, 분이 한 자리일 때 앞에 '0'을 붙여줌 (예: "1" -> "01")
  const pad = (value: string) => String(value).padStart(2, "0");

  if (!year || !month || !day || !hour || !minute) return "선택";

  // year가 4자리 숫자라면 뒤 2자리만 잘라내고, 아니면 원래 값 사용
  const formattedYear =
    String(year).length === 4 ? String(year).slice(-2) : year;

  const datePart = `${formattedYear}/${pad(month)}/${pad(day)}`;
  const timePart = `${pad(hour)}:${pad(minute)}`;
  return `${datePart} ${timePart}`;
};

/**
 * @function getDueDateText
 * @description 응답기한을 일·시간·분 또는 시작 시간까지 문구로 표시한다.
 * @param dueDate - 일·시간·분 입력값. null은 시작 시간까지를 의미한다.
 * @param isFixed - 응답기한 입력 고정 여부.
 * @returns string - 응답기한 또는 기본·고정 안내 문구.
 */
export const getDueDateText = (
  dueDate: DateTimeInput | null | undefined,
  isFixed = false,
) => {
  // 응답 기한이 고정된 경우 "시작 시간까지" 출력
  // 1. 다시 부탁하기에서 시작까지 1시간 미만이라 응답 기한에 null 값이 저장되며 "시작 시간까지"로 표시 (이땐 응답 기한 값 임의 조정 불가)
  // 2. 요청 작성/다시 부탁하기 - 초기화 또는 시작 시간 초과로 null이 저장되면 "시작 시간까지"로 표시
  if (isFixed || dueDate === null) return "시작 시간까지";

  // 없으면 "선택" 출력
  if (!dueDate) return "선택";
  const days = parseInt(dueDate.days, 10) || 0;
  const hours = parseInt(dueDate.hours, 10) || 0;
  const minutes = parseInt(dueDate.minutes, 10) || 0;

  // 정확히 1일 0시간 0분일 때만 "24시간 (기본)" 출력
  if (days === 1 && hours === 0 && minutes === 0) {
    return "24시간 (기본)";
  }

  // 그 외의 경우 조합해서 출력 (예: "2일 3시간", "1일 30분")
  let text = "";
  if (days > 0) text += `${days}일`;
  if (hours > 0) text += ` ${hours}시간`;
  if (minutes > 0) text += ` ${minutes}분`;

  return text;
};
