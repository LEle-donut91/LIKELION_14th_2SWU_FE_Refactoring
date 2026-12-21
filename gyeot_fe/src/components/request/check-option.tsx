import { cn } from "@/utils/shared/cn";

/**
 * @interface CheckOptionProps
 * @description 공개 정보 체크박스 선택 컴포넌트의 속성.
 * @property data - 표시할 항목 목록.
 * @property data.id - 고유 식별자.
 * @property data.title - 표시할 제목.
 * @property data.description - 표시할 설명.
 * @property checkedValue - 선택한 항목의 식별자 목록.
 * @property onChecked - 체크 항목 변경 함수.
 */
interface CheckOptionProps {
  data?: { id: string; title: string; description?: string }[];
  checkedValue: string[];
  onChecked: (value: string[]) => void;
}

/**
 * @function CheckOption
 * @description CheckOption 컴포넌트를 렌더링한다.
 * @param props - 컴포넌트에 전달할 속성.
 * @returns React.JSX.Element - 렌더링한 컴포넌트.
 */
function CheckOption({
  data = [], // 안심카드 정보 목록 [{ id, title, description }, ...]
  checkedValue, // 현재 전체 그룹에서 체크된 체크박스 버튼의 ID 배열
  onChecked, // 체크박스 버튼 선택 시 체크된 ID를 전달하는 콜백 함수
}: CheckOptionProps) {
  return (
    <div className="mb-12 flex flex-col gap-4">
      {data.map(({ id, title, description }) => {
        // 현재 항목의 ID가 배열(체크된 항목의 ID를 담은 배열)에 포함되어있는지 확인
        const isChecked = checkedValue.includes(id);

        // 체크 시 배열에 추가하거나 제거하는 토글 로직 구현
        const handleToggle = () => {
          if (isChecked) {
            // 이미 있으면 제거 (체크 해제)
            onChecked(checkedValue.filter((item) => item !== id));
          } else {
            // 없으면 추가 (체크)
            onChecked([...checkedValue, id]);
          }
        };

        return (
          <label key={id} className="flex cursor-pointer">
            <input
              type="checkbox"
              id={id}
              className="sr-only"
              name="checkOptionGroup" // 동일한 name으로 하나의 그룹으로 묶음
              checked={isChecked}
              onChange={handleToggle}
            />
            <div className="flex flex-1 flex-col gap-1">
              <span
                className={cn(
                  `${isChecked ? "text-olive-600" : "text-gray-900"} text-body-strong`,
                )}
              >
                {title}
              </span>
              <span className="text-caption-medium text-gray-700">
                {description}
              </span>
            </div>

            <div className="ml-auto p-[3.5px]">
              <img
                alt=""
                src={
                  isChecked
                    ? "/icons/iconCheckOn.svg"
                    : "/icons/iconCheckOff.svg"
                }
                className={
                  isChecked
                    ? "filter-[brightness(0)_saturate(100%)_invert(39%)_sepia(54%)_saturate(515%)_hue-rotate(41deg)_brightness(94%)_contrast(85%)]"
                    : "filter-[brightness(0)_saturate(100%)_invert(54%)_sepia(9%)_saturate(160%)_hue-rotate(13deg)_brightness(96%)_contrast(90%)]"
                }
              />
            </div>
          </label>
        );
      })}
    </div>
  );
}

export default CheckOption;
