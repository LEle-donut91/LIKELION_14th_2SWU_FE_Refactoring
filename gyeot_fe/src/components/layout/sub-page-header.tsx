import { useRouter } from "@tanstack/react-router";

import { HOME_ROUTES } from "@/constants/route";

/**
 * @interface SubPageHeaderProps
 * @description 원본 상세 화면에서 사용하는 서브페이지 헤더 속성.
 * @property title - 가운데 표시할 페이지 제목.
 * @property rightText - 오른쪽 버튼 문구.
 * @property onRightTextClick - 오른쪽 버튼 클릭 함수.
 */
interface SubPageHeaderProps {
  title: string;
  rightText?: string;
  onRightTextClick?: () => void;
}

/**
 * @function SubPageHeader
 * @description 원본의 세 영역 배치를 유지한 제목과 뒤로 가기 버튼을 표시한다.
 * @param props - 제목과 오른쪽 버튼 속성.
 * @returns React.JSX.Element - 서브페이지 헤더.
 */
export default function SubPageHeader({
  title,
  rightText,
  onRightTextClick,
}: SubPageHeaderProps) {
  const router = useRouter();
  const handleBack = () => {
    if (router.history.canGoBack()) router.history.back();
    else void router.navigate({ to: HOME_ROUTES.INDEX, replace: true });
  };
  return (
    <header className="grid grid-cols-[minmax(48px,1fr)_minmax(0,max-content)_minmax(48px,1fr)] items-center gap-4 p-4">
      <div className="justify-self-start">
        <button
          type="button"
          aria-label="뒤로 가기"
          onClick={handleBack}
          className="-m-2 flex size-11 cursor-pointer items-center justify-center"
        >
          <img src="/icons/iconLeft.svg" alt="" className="size-7" />
        </button>
      </div>
      <h1 className="text-display-small truncate text-center text-gray-900">
        {title}
      </h1>
      <div className="justify-self-end">
        {rightText && (
          <button
            type="button"
            className="text-body-medium cursor-pointer whitespace-nowrap text-gray-600"
            onClick={onRightTextClick}
          >
            {rightText}
          </button>
        )}
      </div>
    </header>
  );
}
