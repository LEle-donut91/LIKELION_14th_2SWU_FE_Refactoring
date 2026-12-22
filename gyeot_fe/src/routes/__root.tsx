import { createRootRoute, Outlet } from "@tanstack/react-router";

import Toast from "@/components/layout/toast";

export const Route = createRootRoute({
  component: () => (
    <div className="flex min-h-dvh justify-center bg-olive-100">
      <div className="bg-base-000 relative isolate h-dvh w-full max-w-100.5 scrollbar-none overflow-x-hidden overflow-y-auto min-[403px]:min-h-218.5 min-[403px]:rounded-2xl [&::-webkit-scrollbar]:hidden">
        <Outlet />
        <Toast />
      </div>
    </div>
  ),
  notFoundComponent: () => <main>페이지를 찾을 수 없어요.</main>,
});
