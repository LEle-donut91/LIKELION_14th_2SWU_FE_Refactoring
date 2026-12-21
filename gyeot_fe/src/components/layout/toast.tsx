import { Toaster } from "sonner";

/**
 * @function Toast
 * @description 공통 안내 토스트를 표시한다.
 * @returns React.JSX.Element - 공통 토스트 표시 영역.
 */
function Toast() {
  return (
    <Toaster
      position="bottom-center"
      duration={3000}
      offset={{ bottom: "44px" }}
      mobileOffset={{ bottom: "44px" }}
      toastOptions={{
        unstyled: true,
        classNames: {
          toast:
            "flex w-full justify-center rounded-full bg-beige-600 px-8 py-3 text-base-000",
          title: "text-body-medium text-center font-normal",
        },
      }}
    />
  );
}

export default Toast;
