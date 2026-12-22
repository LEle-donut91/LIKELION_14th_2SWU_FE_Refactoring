/**
 * @interface GetApiFallbackProps
 * @description GET 요청 실패 시 표시할 공통 안내와 재시도 버튼의 속성.
 * @property onRetry - 재시도 버튼을 누르면 실행할 조회 함수.
 * @property isRetrying - 재시도 진행 여부. 진행 중에는 버튼을 비활성화한다.
 */
interface GetApiFallbackProps {
  onRetry: () => void | Promise<unknown>;
  isRetrying?: boolean;
}

/**
 * @function GetApiFallback
 * @description GET 요청 실패 안내와 중복 클릭을 막는 재시도 버튼을 표시한다.
 * @param props - 재시도 함수와 진행 상태.
 * @returns React.JSX.Element - 공통 조회 실패 안내 영역.
 */
export default function GetApiFallback({
  onRetry,
  isRetrying = false,
}: GetApiFallbackProps) {
  return (
    <section
      aria-label="조회 실패 안내"
      className="flex flex-1 flex-col items-center justify-center gap-6 p-6 text-center"
    >
      <div role="alert" className="flex flex-col gap-2">
        <h2 className="text-title-medium text-gray-900">
          내용을 불러오지 못했어요.
        </h2>
        <p className="text-body-small text-gray-700">
          하단의 버튼을 눌러 다시 시도해 주세요.
        </p>
      </div>
      <button
        type="button"
        disabled={isRetrying}
        aria-busy={isRetrying}
        onClick={() => {
          void onRetry();
        }}
        className="text-body-strong cursor-pointer rounded-2xl bg-olive-200 px-6 py-3 text-olive-900 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isRetrying ? "다시 불러오는 중…" : "다시 시도"}
      </button>
    </section>
  );
}
