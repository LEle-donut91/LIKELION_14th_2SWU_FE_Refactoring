# 에이전트 작업 지침

## 작업 전 확인

- 작업 전에 저장소 루트와 작업 대상 패키지의 `CONTRIBUTING.md`, `README.md`가 있으면 읽고 따른다.
- 이 지침은 저장소 전체에 적용한다.

## 파일 수정

- 파일 생성·삭제·수정은 `apply_patch` 도구를 사용한다.

## 작업 후 검증

- 코드 작업을 마친 뒤 `gyeot_fe` 디렉터리에서 다음 명령어를 모두 실행한다.
  1. `pnpm format:check` — Prettier 포맷 검사.
  2. `pnpm lint` — ESLint 검사.
  3. `pnpm build` — TypeScript 검사 및 Vite 프로덕션 빌드.
- 타입 검사는 `pnpm build`에 포함되므로 별도로 중복 실행하지 않는다. 이 저장소에는 `pnpm check` 스크립트가 없으므로 사용하지 않는다.
- 검사에서 발견한 이번 변경의 오류는 `apply_patch`로 수정하고 관련 검사를 다시 실행한다.
- 파일을 직접 수정하는 `pnpm format`, `pnpm lint:fix`는 실행하지 않는다.
- 기존 코드의 문제나 실행 환경 때문에 해결할 수 없는 실패는 원인과 함께 보고한다.
- 최종 응답에 실행한 명령어와 각 검사의 통과 여부를 명시하고, 실행하지 못한 검사가 있다면 그 이유를 보고한다.

## JSDoc 작성

- JSDoc은 모듈 최상위 선언과 그 객체 값의 속성, 열거형 멤버에 작성한다. 최상위 선언에는 함수, 커스텀 훅, 컴포넌트, 상수, 변수, 타입 별칭, 인터페이스, 열거형을 포함한다. 타입·인터페이스의 멤버 설명은 선언 위 JSDoc에 모아서 작성한다.
- 함수·커스텀 훅·컴포넌트·메서드·콜백 내부의 선언에는 JSDoc을 작성하지 않는다. 내부 함수, 핸들러, 콜백, 지역 상수·변수, 상태값, ref, 계산값, 지역 객체의 속성도 모두 제외한다. 필요한 설명은 일반 주석으로 작성한다.
- JSDoc 작성 대상 선언을 추가하거나 수정할 때 해당 선언의 JSDoc을 함께 작성하거나 갱신한다.
- JSDoc은 대상 선언 바로 위에 작성하고, 설명은 한국어로 작성한다.
- 함수의 태그는 `@function`, `@description`, `@param`, `@returns` 순서로 작성한다.
- `@function`에는 함수 이름을 작성한다.
- `@param`은 매개변수마다 `이름 - 설명.` 형식으로 작성한다. 매개변수가 없으면 생략한다.
- `@returns`는 `반환 타입 - 설명.` 형식으로 작성한다. 반환값이 없으면 `void - 반환값 없음.`으로 작성한다.
- 상수에는 `@constant`, `@description` 순서로 작성한다. 일반 변수와 객체 값의 속성에는 `@description`을 작성한다. 타입·인터페이스의 속성 설명은 아래의 `@property` 규칙을 따른다.
- 타입 별칭에는 `@typedef`, `@description` 순서로 작성하고, 인터페이스에는 `@interface`, `@description` 순서로 작성한다. 각 이름 태그에는 실제 선언 이름을 기재한다.
- 타입 별칭과 인터페이스의 JSDoc은 선언 바로 위에 하나만 작성한다. 객체 형태의 타입과 인터페이스의 속성 설명은 `@description` 다음에 `@property 속성명 - 설명.` 형식으로 모아서 작성한다.
- 타입·인터페이스 내부의 멤버에는 개별 JSDoc을 작성하지 않는다. 중첩 속성은 `부모.자식` 형식으로 설명한다. 설명할 속성이 없는 타입에는 `@property`를 작성하지 않는다.
- 열거형에는 `@enum {타입}`, `@description` 순서로 작성한다. 열거형 멤버에는 각각 `@description`을 작성한다.
- 함수에만 해당하는 `@function`, `@param`, `@returns`는 상수나 타입 선언에 사용하지 않는다.
- 선언의 역할이나 동작, 매개변수, 반환값, 타입 구조가 변경되면 JSDoc도 실제 구현과 일치하도록 갱신한다.

### 작성 예시

```ts
/**
 * @function toDate
 * @description Date 또는 ISO 문자열을 Date 객체로 통일한다.
 * @param value - 변환할 값.
 * @returns Date - 변환한 일시.
 */
```

```ts
/**
 * @constant DEFAULT_PAGE_SIZE
 * @description 목록 조회 시 사용하는 기본 페이지 크기.
 */
const DEFAULT_PAGE_SIZE = 20;

/**
 * @typedef RequestStatus
 * @description 요청의 진행 상태.
 */
type RequestStatus = "pending" | "completed";

/**
 * @interface RequestItem
 * @description 목록에 표시할 요청 정보.
 * @property id - 요청의 고유 식별자.
 */
interface RequestItem {
  id: number;
}
```
