import { createRootRoute, Outlet } from "@tanstack/react-router";
import { SkeletonTheme } from "react-loading-skeleton";

import Toast from "@/components/layout/toast";

/**
 * @constant Route
 * @description 공통 레이아웃과 토스트, Skeleton의 프로젝트 색상 테마를 제공하는 루트 라우트.
 */
export const Route = createRootRoute({
  component: () => (
    <div className="flex min-h-dvh justify-center bg-olive-100">
      <div className="bg-base-000 relative isolate h-dvh w-full max-w-100.5 scrollbar-none overflow-x-hidden overflow-y-auto min-[403px]:min-h-218.5 min-[403px]:rounded-2xl [&::-webkit-scrollbar]:hidden">
        <SkeletonTheme
          baseColor="var(--color-gray-100)"
          highlightColor="var(--color-gray-050)"
        >
          <Outlet />
        </SkeletonTheme>
        <Toast />
      </div>
    </div>
  ),
  notFoundComponent: () => <main>페이지를 찾을 수 없어요.</main>,
});
