import { useEffect, useState } from "react";

import { formatSecondsToTime } from "@/utils/request/get-timer";

/**
 * @function useTimer
 * @description 활성 상태에서 초 단위 카운트다운 또는 절대 기한까지의 남은 시간을 반환한다.
 * @param initialSeconds - 상대 카운트다운의 초기 초.
 * @param enabled - 타이머 활성 여부.
 * @param deadline - 절대 기한 ISO 문자열. 지정하면 초기 초 대신 사용한다.
 * @returns hour·minute·second가 두 자리 문자열인 남은 시간 객체.
 */
export function useTimer(
  initialSeconds = 0,
  enabled = true,
  deadline: string | null = null,
) {
  const [remaining, setRemaining] = useState(initialSeconds);
  const [now, setNow] = useState(Date.now);

  useEffect(() => {
    if (!enabled) return;

    const interval = setInterval(() => {
      if (deadline) {
        const currentTime = Date.now();
        setNow(currentTime);
        if (currentTime >= Date.parse(deadline)) clearInterval(interval);
        return;
      }
      setRemaining((prev) => {
        if (prev <= 1) clearInterval(interval); // 0초가 되면 타이머 삭제
        return Math.max(prev - 1, 0);
      });
    }, 1000);

    // 언마운트 시 타이머 삭제
    return () => clearInterval(interval);
  }, [enabled, deadline]);

  const deadlineSeconds = Math.floor((Date.parse(deadline ?? "") - now) / 1000);
  return formatSecondsToTime(
    deadline
      ? Math.max(Number.isFinite(deadlineSeconds) ? deadlineSeconds : 0, 0)
      : remaining,
  );
}
