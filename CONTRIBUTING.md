# 🤝 FE 협업 & 컨벤션 가이드

FE 팀 내 협업 방식과 컨벤션을 정리한 문서입니다.

## 📑 목차

1. [프로젝트 실행 방법](#-프로젝트-실행-방법)
2. [협업 워크플로우](#-협업-워크플로우)
3. [Git 브랜치 전략](#-git-브랜치-전략)
4. [브랜치 네이밍 컨벤션](#-브랜치-네이밍-컨벤션)
5. [커밋 컨벤션](#-커밋-컨벤션)
6. [코드 컨벤션](#-코드-컨벤션)
7. [Git 충돌 해결 가이드](#-git-충돌-해결-가이드)
8. [GitHub Actions 관련](#-GitHub-Actions-관련)


## 🚀 프로젝트 실행 방법

```bash
# 프로젝트 디렉터리로 이동
cd gyeot_fe

# package.json에 나열된 모든 라이브러리 자동 설치
pnpm install

# 개발 서버 실행
pnpm dev
```

### 📜 주요 스크립트

> 모든 명령어는 `gyeot_fe` 디렉터리에서 실행합니다.

| 명령어 | 설명 |
| --- | --- |
| `pnpm dev` | 개발 서버 실행 |
| `pnpm lint` | ESLint 규칙 검사 |
| `pnpm lint:fix` | ESLint에서 자동 수정 가능한 문제 수정 |
| `pnpm format` | Prettier로 코드 포맷 자동 수정 |
| `pnpm format:check` | 파일 수정 없이 Prettier 포맷 검사 |
| `pnpm build` | TypeScript 검사 및 프로덕션 빌드 |
| `pnpm preview` | 빌드 결과를 로컬에서 미리 보기 (`pnpm build` 후 실행) |


## 🔄 협업 워크플로우

### 기본 원칙

- **1 Issue = 1 PR** 원칙을 따릅니다. 작업 단위인 이슈 하나에 PR 하나를 연결합니다.

- Sub Issue는 사용하지 않고, **Parent Issue만 생성**합니다.

- **Issue 제목과 PR 제목은 동일하게 작성**합니다.

- 기능 PR은 `기능 브랜치 → develop`으로, 배포 PR은 `develop → main`으로 작성합니다.

### ⭐ 1. 이슈 생성

1. GitHub `Issues` 탭 → **New issue** 클릭

2. 작업에 맞는 **Issue 템플릿** 선택 (Bug Report / Feature Request / Maintenance Issue / Release Issue)

3. 내용을 작성한 뒤 **Parent Issue 생성** (Create)

### 🧑‍💻 2. 작업 진행

1. [브랜치 네이밍 컨벤션](#-브랜치-네이밍-컨벤션)을 확인한 뒤, `develop`에서 **새 브랜치 생성**

2. [코드 컨벤션](#-코드-컨벤션)과 [커밋 컨벤션](#-커밋-컨벤션)을 지키며 본인이 만든 브랜치에서 작업 진행

### 📝 3. PR & Review & Merge
> Git 충돌 시, [Git 충돌 해결 가이드](#-git-충돌-해결-가이드) 참고할 것
> 
> Discord 알림용 채널 생성 (PR Open, PR Merge할 때 알림 전송)

1. 담당자가 이슈와 **동일한 제목으로 `기능 브랜치 → develop` PR 작성**

2. PR 생성한 뒤, FE 톡방에 따로 리뷰 요청 연락 남길 것 (리뷰어 승인이 필요한 경우에만)

3. **리뷰 진행 방법**

    - 리뷰어는 [CODEOWNERS](.github/CODEOWNERS)에 따라 자동으로 지정됨

    - 이상 없는 경우: `Files changed` → `Review changes` → `Approve` → `Submit review`

    - 수정이 필요한 경우: 코드 줄 왼쪽 `+` 클릭 → 코멘트 작성 → `Start a review` → `Review changes` → `Request changes`

    - 수정 반영 후에는 PR 작성자가 push하고, 리뷰어에게 `Re-request review` 요청

4. Code Owner의 승인 이후, PR 작성자가 직접 `develop`으로 **Squash and merge**

5. Discord에 PR Merge 알림이 오면, 다른 팀원은 `develop` → **본인이 현재 작업 중인 로컬 브랜치**에 머지해 반영한 뒤 이어서 개발 진행

### 🚀 4. main으로 병합 (배포)

> 해당 작업은 `develop`에서 충분한 테스트를 거친 뒤, FE 파트장이 진행

1. Release Issue 템플릿으로 이슈를 생성

2. `develop`에서 배포할 변경 사항과 주요 기능의 동작을 확인

3. 생성한 이슈와 동일한 제목으로 `develop → main` PR을 작성

4. 생성한 PR의 `Commits`와 `Files changed`에서 변경된 범위를 확인

5. 별도 리뷰 승인 없이 **Create a merge commit** 방식으로 병합

6. 최초 배포인 경우 GitHub 저장소의 default 브랜치를 `develop`에서 `main`으로 변경

7. Vercel에서 FE 배포 진행

8. 배포 결과와 실제 서비스 동작을 확인

## 🌿 Git 브랜치 전략

> **Git Flow 방식을 따르되, `release` 브랜치는 사용하지 않습니다.**

### 브랜치 종류

| 브랜치 | 설명 |
| --- | --- |
| `main` | 배포 가능한 안정 상태를 유지하는 브랜치 |
| `develop` | 각 기능 브랜치가 merge되는 통합 개발 브랜치 |
| `기능 브랜치` | `develop`에서 분기하여 개별 이슈를 작업하는 브랜치 |

### 기본 브랜치 운영

- Vercel 최초 배포 전까지 GitHub 저장소의 default 브랜치는 `develop`으로 설정합니다.

- Vercel 최초 배포 직전에 default 브랜치를 `main`으로 변경한 뒤, FE 배포를 진행합니다.

- 최초 배포 이후에는 default 브랜치를 `main`으로 유지합니다.

### 브랜치 보호 및 병합 규칙

> 리뷰어는 [CODEOWNERS](.github/CODEOWNERS)에 따라 자동으로 지정됩니다.
>
> `develop → main` PR은 빠른 진행을 위해 리뷰어 승인 없이 병합합니다.

| 항목 | `develop` | `main` | 관리 방식 |
| --- | --- | --- | --- |
| Source 브랜치 | - | `develop`만 허용 | Rulesets + GitHub Actions |
| 병합 전 CI | 필요 | 필요 | Rulesets + GitHub Actions |
| 병합 전 Code Owner 승인 | 필요 | 불필요 | Rulesets |
| 허용 병합 방식 | Squash and merge | Create a merge commit | Rulesets |
| 브랜치 삭제 | 금지 | 금지 | Rulesets |
| Force push | 금지 | 금지 | Rulesets |

## 🔖 브랜치 네이밍 컨벤션

> **`<타입>/#<Issue 번호>-<간단한 설명>`**

### 📌 타입 종류 (prefix)

| 타입 | 설명 |
| --- | --- |
| `feat` | 새로운 기능 개발 |
| `fix` | 버그 수정 |
| `design` | CSS 등 사용자 UI 디자인 변경 |
| `style` | 코드 스타일 수정 - 코드 포맷 변경, 세미콜론 누락 (기능 변경 없음) |
| `refactor` | 리팩토링 (기능 변경 없이 구조 개선) |
| `test` | 테스트 코드 관련 |
| `chore` | 문서 수정, 세팅 변경 등 잡일 |

### 🔎 예시

- `feat/#12-splash-ui`

- `fix/#15-login-api`

- `refactor/#18-onboarding-ui`

## 💬 커밋 컨벤션

> **커밋 헤더**를 붙여서 작성합니다.

- 예시
    - `feat: 로그인 UI 구현`

    - `fix: 회원가입 API 연동 버그 해결`

    - `docs: README 수정`

    - `chore: React 초기 세팅`

| 커밋 헤더 | 설명 |
| --- | --- |
| `feat` | 새로운 기능을 추가할 경우 |
| `fix` | 버그/에러를 고친 경우 |
| `design` | CSS 등 사용자 UI 디자인 변경 |
| `style` | 코드 스타일 수정 - 코드 포맷 변경, 세미콜론 누락 (기능 변경 없음) |
| `refactor` | 프로덕션 코드(비즈니스 로직)의 리팩토링 (변수 이름 변경 포함) |
| `comment` | 필요한 주석 추가 및 변경 |
| `docs` | 문서(README 등)를 수정한 경우 |
| `test` | 테스트 코드 추가/수정, 테스트 리팩토링 |
| `resource` | 이미지, json 파일 등 추가·편집 등의 변경사항 |
| `rename` | 파일 혹은 폴더명을 수정하거나 옮기는 작업만 한 경우 |
| `remove` | 파일을 삭제하는 작업만 수행한 경우 |
| `chore` | 그 외 기타 작업 (초기 세팅, 설정 파일 수정 등 잡일) |

## 🧑‍🎨 코드 컨벤션

### 📂 디렉터리 및 import 규칙

- 아이콘·이미지·폰트는 `public/`에만 추가합니다.

- `routes/`에는 경로 정의·페이지 연결·라우트 설정을, `pages/`에는 페이지 단위의 화면 구성과 데이터·이벤트 연결을, `components/`에는 UI 요소의 표시와 상호작용을 담당하는 코드를 담습니다.

- 상수는 `constants/`에, 계산·변환·검증 함수 등은 `utils/`에 배치합니다.

- `api/`에는 axios 공통 설정, 토큰 관리, 서버에 HTTP 요청을 보내고 응답을 받는 로직만을 넣습니다. 요청 Model을 DTO로 변환하거나, 응답 DTO를 Model로 변환하는 로직은 `services/`에 작성합니다.

- TanStack Query의 `useQuery`를 사용하는 조회 훅은 `queries/`에, `useMutation`을 사용하는 변경 훅은 `mutations/`에 넣습니다.

- 그 외의 커스텀 훅은 `hooks/`에, Zustand를 사용하는 클라이언트 상태 및 상태 변경 로직은 `stores/`에 넣습니다.

- Props 타입·인터페이스는 해당 컴포넌트 파일에 선언하고, 그 외 타입·인터페이스는 `types/`에 배치합니다.

- 도메인 전용 코드는 각 역할별 디렉터리의 도메인 폴더에, 공통 코드는 해당 디렉터리 바로 아래에 배치합니다. (단, 여러 도메인에서 사용하는 공통 컴포넌트는 `components/layout/`에 배치합니다.)

- 공통 코드에서 도메인 전용 코드를 import하거나, 서로 다른 도메인 간에 import하는 것은 금지합니다.

- `README.md`의 디렉터리 구조에 명시되지 않은 폴더는 따로 만들지 않습니다. 필요한 경우 FE 팀 내 논의를 거친 뒤 추가합니다.

### 📌 파일 네이밍 규칙

> **파일의 기본 이름은 `kebab-case`** 로 작성합니다.
>
> 단, `index.tsx`, `__root.tsx`, `detail.$id.tsx` 같은 TanStack Router 규칙 파일명과 `routeTree.gen.ts`는 예외입니다.

| 폴더 | 네이밍 규칙 | 예시 |
| --- | --- | --- |
| `routes/` | TanStack Router 규칙 (`$param`, `.`으로 경로 구분) | `detail.$id.tsx` |
| `pages/` | 페이지명 + `-page` | `request-detail-page.tsx` |
| `components/` | 역할 | `option-check.tsx` |
| `api/` | API 호출: 리소스 + `-api` / 공통 설정·토큰 관리: 역할에 따라 명명 | `detail-api.ts`, `axios-instance.ts`, `access-token.ts` |
| `queries/` | 리소스 + `-query` | `detail-query.ts` |
| `mutations/` | 동작 + `-mutation` | `send-mutation.ts` |
| `services/` | 기능/역할 + `-service` | `create-service.ts` |
| `hooks/` | use + 기능/역할 | `use-timer.ts` |
| `stores/` | 기능 + `-store` | `form-store.ts` |
| `constants/` | 기능 | `date-time.ts` |
| `utils/` | 기능/역할 | `date-format.ts` |
| `types/` 의 일반 type 파일 | 기능 + `-type` | `user-type.ts` |
| `types/` 의 Model·DTO 파일 | 기능 + `-data` | `user-data.ts` |
| `public/icons`, `public/images` | 간단한 설명 | `home-nav.svg` |
| 테스트 | 대상 파일명 + `.test` (대상 파일 옆) | `date-format.test.ts` |

- DTO: 백엔드 API 요청(Request) 및 응답(Response) 원본 타입

- Model: API 요청·응답(DTO)을 프론트엔드에서 쓰기 좋게 가공(매핑)한 도메인 객체

- 객체 타입을 선언할 때는 `interface`를 우선 사용합니다. 객체 타입이 아니거나, 유니언·매핑 타입처럼 `type`이 필요한 경우엔 `type`을 사용합니다.

- API 요청·응답 DTO와 프론트엔드에서 사용할 Model은 `*-data.ts`에 선언하고, 그 외의 타입은 `*-type.ts`에 선언합니다.

### 🧾 코드 레벨 네이밍 규칙

> 페이지명을 억지로 포함할 필요는 없습니다.

| 구분 | 네이밍 규칙 | Case | 예시 |
| --- | --- | --- | --- |
| **컴포넌트** | 파일명을 `PascalCase`로 변환 | `PascalCase` | `RecordCard` |
| **일반 변수** | 역할/의미 명시 | `camelCase` | `recordList` |
| **Boolean 변수** | `is` / `has` / `can` + 역할/의미 | `camelCase` | `isLoading` |
| **상수** | 역할/의미 명시 | `UPPER_SNAKE_CASE` | `MAX_FILE_SIZE` |
| **일반 함수** | 기능 명시 | `camelCase` | `getRecord()` |
| **커스텀 훅** | `use` + 기능 | `camelCase` | `useRecord()` → 기록 상태/로직 관리<br>`useAuth()` → 로그인·인증 상태/로직 관리 |
| **Event Handler** | `handle` + 대상 + 동작 | `camelCase` | `handleRecordSave()` → 경비 기록 저장 |
| **요청 DTO 타입** | 기능 + RequestDTO | `PascalCase` | `UserRequestDTO` |
| **응답 DTO 타입** | 기능 + ResponseDTO | `PascalCase` | `UserResponseDTO` |
| **요청 Model 타입** | 기능 + Model | `PascalCase` | `UserRequestModel` |
| **응답 Model 타입** | 기능 + Model | `PascalCase` | `UserResponseModel` |
| **Props 타입** | 기능 + Props | `PascalCase` | `ButtonProps` |
| **그 외의 타입** | 기능 명시 | `PascalCase` | `RequestForm` |

### 🎨 Tailwind 규칙

- 스타일은 Tailwind만 사용하며 별도 CSS 파일(`.module.css`)을 만들지 않습니다.

- 전역 토큰은 `index.css`의 `@theme`에서 관리합니다.

- 색상·폰트는 테마 토큰만 사용합니다. 임의 값(`text-[#1a2b3c]`)은 지양합니다.

### 🔍 ESLint 규칙

> 설정 파일: [`gyeot_fe/eslint.config.js`](gyeot_fe/eslint.config.js)

- `**/*.{ts,tsx}`에 JavaScript·TypeScript 권장 규칙, React Hooks 권장 규칙, React Refresh의 Vite 규칙을 적용합니다. `dist/`는 검사에서 제외합니다.

- import는 `eslint-plugin-import`의 권장·TypeScript 규칙으로 검사합니다. TypeScript 경로 해석은 `tsconfig.app.json`을 기준으로 하며, `@/**`는 내부 모듈로 분류합니다.

- `import/no-restricted-paths`로 서로 다른 도메인 간 import를 **오류(error)** 로 처리합니다. 상대 경로와 별칭 모두 해석된 실제 파일 경로를 기준으로 검사합니다.

  - 검사 대상 도메인: `home`, `request`, `relation`, `card`, `situation`. 도메인을 추가하면 `eslint.config.js`의 `domains` 목록에도 추가합니다.

- `import/order` 위반은 **오류(error)** 로 처리합니다.

  - 순서: Node.js 내장 모듈(`builtin`) → 외부 패키지(`external`) → 내부 모듈(`internal`) → 상위 경로(`parent`) → 같은 디렉터리(`sibling`) → 타입(`type`)

  - 그룹 사이에는 빈 줄을 넣고, 그룹 안에서는 대소문자를 구분하지 않고 경로를 알파벳 오름차순으로 정렬합니다.

- `eslint-config-prettier`로 Prettier와 충돌하는 ESLint 포맷 규칙을 비활성화합니다. 포맷은 Prettier로 검사·수정합니다.

### ✨ Prettier 규칙

> 설정 파일: [`gyeot_fe/.prettierrc`](gyeot_fe/.prettierrc)

| 항목 | 적용 규칙 |
| --- | --- |
| 들여쓰기 | 탭 대신 공백 2칸 (`useTabs: false`, `tabWidth: 2`) |
| 줄 길이 | 80자를 기준으로 줄바꿈 (`printWidth: 80`) |
| 줄바꿈 문자 | LF (`endOfLine: "lf"`) |
| 세미콜론 | 사용 (`semi: true`) |
| 따옴표 | JavaScript·TypeScript 문자열과 JSX 속성에 큰따옴표 사용 (`singleQuote: false`, `jsxSingleQuote: false`) |
| 객체 속성 따옴표 | 필요한 경우에만 사용 (`quoteProps: "as-needed"`) |
| 후행 쉼표 | 허용되는 모든 위치에 추가 (`trailingComma: "all"`) |
| 화살표 함수 매개변수 | 항상 괄호 사용 (`arrowParens: "always"`) |
| 객체 중괄호 공백 | 공백 추가: `{ foo: bar }` (`bracketSpacing: true`) |
| JSX·HTML 속성 | 속성마다 줄바꿈을 강제하지 않음 (`singleAttributePerLine: false`) |
| 여러 줄 태그의 닫는 `>` | 다음 줄에 배치 (`bracketSameLine: false`) |
| HTML 공백 | CSS의 `display` 기본값에 따라 처리 (`htmlWhitespaceSensitivity: "css"`) |
| Markdown 본문 줄바꿈 | 기존 줄바꿈 유지 (`proseWrap: "preserve"`) |
| 내장 언어 포맷 | 자동 적용 (`embeddedLanguageFormatting: "auto"`) |
| 삼항 연산자 | 실험적 포맷 사용 안 함 (`experimentalTernaries: false`) |
| Tailwind 클래스 | `prettier-plugin-tailwindcss`로 클래스 순서 자동 정렬 |

## 🔧 Git 충돌 해결 가이드

### 1️⃣ develop → feature 브랜치로 Merge

`develop`의 최신 내용을 **현재 작업 중인 feature 브랜치**에 반영합니다.

### 2️⃣ VSCode로 열어서 충돌 구간 찾기

```text
<<<<<<< HEAD
print("로그인 성공")
=======
print("Login success")
>>>>>>> develop
```

- `<<<<<<< HEAD` ~ `=======` : **현재 브랜치(feature)** 의 내용

- `=======` : 두 버전의 경계

- `=======` ~ `>>>>>>> develop` : **merge하려는 브랜치(develop)** 의 내용

### 3️⃣ 원하는 최종 코드로 직접 수정

```text
print("로그인 성공 (Login success)")
```

> ‼️ 반드시 `<<<<<<<`, `=======`, `>>>>>>>` 표식은 **삭제**할 것!

수정을 마친 뒤에는 변경 사항을 커밋하여 Push합니다.

## ⚙️ GitHub Actions 관련

- GitHub Actions로 이슈·PR 관리와 코드 검증을 자동화합니다.

- 워크플로 설정은 `.github/workflows/`에서 관리합니다.

### 주요 자동화

> Rulesets에 필수 검사로 등록된 작업이 실패하면 해당 브랜치로의 병합이 차단됩니다.

| 작업 구분 | 작업 내용 | Rulesets 필수 검사 | 대상 브랜치 | 설정 파일 |
| --- | --- | --- | --- | --- |
| 이슈 담당자 | 이슈 Assignee 자동 지정 | X | - | [issue-assign.yml](.github/workflows/issue-assign.yml) |
| 이슈 종료 | 이슈 Close 자동 처리 | X | - | [issue-close.yml](.github/workflows/issue-close.yml) |
| PR 담당자 | PR Assignee 자동 지정 | X | - | [pr-assign.yml](.github/workflows/pr-assign.yml) |
| PR 라벨 | PR Label 자동 적용 | X | - | [pr-label.yml](.github/workflows/pr-label.yml) |
| Source 브랜치 검사 | Source 브랜치가 `develop`인지 검사 | O | `main` | [main-pr-branch-check.yml](.github/workflows/main-pr-branch-check.yml) |
| CI | 포맷, 린트 및 빌드 등 검사 | O | `main`, `develop` | [ci.yml](.github/workflows/ci.yml) |

### 작업 시 참고 사항

- 실행 결과는 PR의 `Checks` 또는 저장소의 `Actions` 탭에서 확인합니다.

- 검사 실패 시 로그에서 원인을 확인하고 수정한 뒤 다시 검사합니다.
