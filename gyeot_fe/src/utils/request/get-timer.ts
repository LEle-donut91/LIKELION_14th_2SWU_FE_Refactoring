/**
 * @function padTimeUnit
 * @description 타이머 숫자를 두 자리 문자열로 변환한다. (예: 1 -> "01")
 * @param num - 표시할 숫자.
 * @returns string - 두 자리 숫자 문자열.
 */
export const padTimeUnit = (num: number) => String(num).padStart(2, "0");

/**
 * @function parseTimeToSeconds
 * @description HH:MM:SS 문자열을 총 초로 변환한다.
 * @param timeStr - HH:MM:SS 시간 문자열.
 * @returns number - 총 초.
 */
export const parseTimeToSeconds = (timeStr: string | null = "") => {
  const [h, m, s] = String(timeStr)
    .split(":")
    .map((v) => parseInt(v, 10) || 0);
  return (h || 0) * 3600 + (m || 0) * 60 + (s || 0);
};

/**
 * @function formatSecondsToTime
 * @description 총 초를 두 자리 시·분·초 문자열 객체로 변환한다.
 * @param totalSeconds - 총 초.
 * @returns 시·분·초를 두 자리 문자열로 가진 객체.
 */
export const formatSecondsToTime = (totalSeconds: number) => ({
  hour: padTimeUnit(Math.floor(totalSeconds / 3600)),
  minute: padTimeUnit(Math.floor((totalSeconds % 3600) / 60)),
  second: padTimeUnit(totalSeconds % 60),
});
