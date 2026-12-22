import { useNavigate, useRouter } from "@tanstack/react-router";

/**
 * @function useNav
 * @description TanStack Router로 공통 화면 이동과 뒤로 가기 함수를 제공한다.
 * @returns object - 이전 화면, 두 단계 이전 화면, 지정 경로 및 상태 전달 이동 함수 객체.
 */
export function useNav() {
  const navigate = useNavigate();
  const router = useRouter();

  // 한 단계 뒤로 이동한다.
  const handleGoBack = () => {
    router.history.go(-1);
  };

  // 두 단계 뒤로 이동한다.
  const handleGoBackTwice = () => {
    router.history.go(-2);
  };

  // ID가 반영된 경로로 이동한다. replace가 true이면 현재 이력을 교체한다.
  const handleGoNext = (nextPath: string, replace = false) =>
    navigate({ to: nextPath, replace });

  // 지정한 경로로 이동하면서 브라우저 이력 상태에 데이터를 전달한다.
  const handleGoNextWithState = (
    nextPath: string,
    stateObject: Record<string, unknown> = {},
    replace = false,
  ) =>
    navigate({
      to: nextPath,
      replace,
      state: (previous) => ({ ...previous, ...stateObject }),
    });

  return {
    handleGoBack,
    handleGoBackTwice,
    handleGoNext,
    handleGoNextWithState,
  };
}
