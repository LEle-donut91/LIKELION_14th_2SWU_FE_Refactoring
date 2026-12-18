import type { RequestForm } from "@/interfaces/request/form-interface";
import type {
  RequestSituation,
  RequestUser,
} from "@/interfaces/request/selection-interface";
import type { RequestId } from "@/types/request/id-type";

/**
 * @interface RequestFormStore
 * @description 요청 폼 스토어의 상태와 갱신 함수.
 * @property entryId - 진입한 상황 또는 요청 식별자.
 * @property form - 요청 폼 입력값.
 * @property informationSelectionKey - 공개 정보 선택 초기화 판단 키.
 * @property initForm - 진입 식별자와 초기값으로 폼을 초기화하는 함수.
 * @property changeSituation - 선택한 상황과 기간을 변경하는 함수.
 * @property changeUser - 선택한 요청 대상자 변경 함수.
 * @property initInformationSelection - 조건 변경 시 기본 공개 정보를 적용하는 함수.
 * @property setForm - 입력값 또는 갱신 함수로 폼을 변경하는 함수.
 * @property resetForm - 폼과 공개 정보 선택 상태 초기화 함수.
 */
export interface RequestFormStore {
  entryId: RequestId | null;
  form: RequestForm;
  informationSelectionKey: string | null;
  initForm: (entryId: RequestId, initialValues?: Partial<RequestForm>) => void;
  changeSituation: (situation: RequestSituation) => void;
  changeUser: (user: RequestUser) => void;
  initInformationSelection: (selection: {
    helpType: string;
    requestId?: RequestId | null;
    informationIds: RequestId[];
  }) => void;
  setForm: (
    updater: RequestForm | ((form: RequestForm) => RequestForm),
  ) => void;
  resetForm: () => void;
}
