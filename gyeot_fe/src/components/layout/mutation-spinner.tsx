import { FadeLoader } from "react-spinners";

/**
 * @interface MutationSpinnerProps
 * @description 변경 요청의 진행 상태를 전달하는 속성.
 * @property isPending - 변경 요청을 처리하는 중인지 여부.
 */
interface MutationSpinnerProps {
  isPending: boolean;
}

/**
 * @function MutationSpinner
 * @description 전달받은 isPending이 true일 때 공통 스피너와 중복 조작을 막는 오버레이를 표시한다.
 * @param props - 변경 요청의 진행 상태.
 * @returns React.JSX.Element | null - 변경 요청 진행 표시. 진행 중인 요청이 없으면 null.
 */
function MutationSpinner({ isPending }: MutationSpinnerProps) {
  if (!isPending) return null;
  return (
    <div
      role="status"
      aria-label="요청 처리 중"
      aria-live="polite"
      className="bg-opacity-200 fixed inset-0 z-50 flex items-center justify-center"
    >
      <FadeLoader color="var(--color-gray-400)" />
    </div>
  );
}

export default MutationSpinner;
