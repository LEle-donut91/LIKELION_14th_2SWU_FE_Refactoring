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

---

## 🚀 프로젝트 실행 방법

```bash
# 프로젝트 디렉터리로 이동
cd gyeot_fe

# package.json에 나열된 모든 라이브러리 자동 설치
pnpm install

# 개발 서버 실행
pnpm run dev
```

### 📜 주요 스크립트

| 명령어 | 설명 |
| --- | --- |
| `pnpm run lint` | ESLint 규칙 검사 실행 |
| `pnpm run format` | 코드 포맷팅 실행 |
| `pnpm build` | 빌드 |
| `pnpm test` | 테스트 |

> ✅ **PR 올리기 전**에 `pnpm run lint`, `pnpm run format`, `pnpm build`가 모두 통과해야 합니다.

---

## 🔄 협업 워크플로우

### 기본 원칙

- **1 Issue = 1 PR** 원칙을 따릅니다. 작업 단위인 이슈 하나에 PR 하나를 연결합니다.
- Sub Issue는 사용하지 않고, **Parent Issue만 생성**합니다.
- **Issue 제목과 PR 제목은 동일하게 작성**합니다.
- 기능 PR은 `기능 브랜치 → develop`으로 작성하고, 배포 PR은 `develop → main`으로 작성합니다.

### ⭐ 1. 이슈 생성

1. GitHub `Issues` 탭 → **New issue** 클릭
2. 작업에 맞는 **Issue 템플릿** 선택 (Bug Report / Feature Request / Maintenance Issue / Release Issue)
3. 내용을 작성한 뒤 **Parent Issue 생성** (Create)

### 🧑‍💻 2. 작업 진행

1. [브랜치 네이밍 컨벤션](#-브랜치-네이밍-컨벤션)을 확인한 뒤, `develop`에서 **새 브랜치 생성**
2. [코드 컨벤션](#-코드-컨벤션)과 [커밋 컨벤션](#-커밋-컨벤션)을 지키며 본인 브랜치에서 작업

### 📝 3. PR & Review & Merge
> Git 충돌 시, [Git 충돌 해결 가이드](#-git-충돌-해결-가이드) 참고할 것
> 
> Discord 채널의 PR, PR Merge 알림 확인 필수 (알림 설정 꼭 켜둘 것)

1. 담당자가 이슈와 **동일한 제목으로 `기능 브랜치 → develop` PR 작성**
2. **각자 리뷰 진행**
    - 이상 없는 경우: `Files changed` → `Review changes` → `Approve` → `Submit review`
    - 수정이 필요한 경우: 코드 줄 왼쪽 `+` 클릭 → 코멘트 작성 → `Start a review` → `Review changes` → `Request changes`
    - 수정 반영 후에는 작성자가 push하고, 리뷰어에게 `Re-request review`를 요청
3. **N명 이상 Approve** 되면, PR 작성자가 직접 `develop`으로 **Squash and merge**
4. Merge 이후, 다른 팀원은 `develop` → **본인이 현재 작업 중인 로컬 브랜치**에 머지해 반영한 뒤 이어서 개발 진행

### 🚀 4. 배포
1. Release Issue 템플릿으로 이슈를 생성합니다.
2. `develop`에서 배포할 변경 사항과 주요 기능의 동작을 확인합니다.
3. 배포 이슈와 동일한 제목으로 `develop → main` PR을 작성합니다.
4. 배포 PR의 `Commits`와 `Files changed`에서 배포 범위를 확인합니다.
5. 별도 리뷰 승인 없이 **Create a merge commit** 방식으로 병합합니다.
6. 배포 결과와 실제 서비스 동작을 확인합니다.

---

## 🌿 Git 브랜치 전략

> **Git Flow 방식을 따르되, `release` 브랜치는 사용하지 않습니다.**

### 브랜치 종류

| 브랜치 | 설명 |
| --- | --- |
| `main` | 배포 가능한 안정 상태 |
| `develop` | 각 기능 브랜치가 merge되는 통합 개발 브랜치 |

### 개발 흐름

1. 신규 기능 개발 시 `develop` 브랜치를 기준으로 기능 브랜치를 생성해 작업합니다.
2. 작업이 완료된 기능 브랜치는 `develop`으로 **Squash and merge** 합니다.
3. `develop`에서 충분한 테스트를 거친 뒤, `main`으로 **Create a merge commit** 방식으로 병합하여 배포를 진행합니다.

### 브랜치 보호 및 병합 규칙

| 항목 | `develop` | `main` |
| --- | --- | --- |
| Source 브랜치 | 기능 브랜치 | `develop`만 허용 |
| 필수 리뷰 승인 | N명 이상 | 필수 승인 없음 |
| 허용 병합 방식 | Squash and merge | Create a merge commit |
| 브랜치 삭제 | 금지 | 금지 |
| Force push | 금지 | 금지 |

- 브랜치 삭제, Force push, 필수 리뷰 승인 수, 병합 방식은 **GitHub Rulesets**로 관리합니다.
- `main` 대상 PR은 `develop → main`만 가능합니다.
    - **GitHub Actions**로 Source 브랜치가 `develop`인지 검사합니다.
    - `main`의 **GitHub Ruleset**에 `check-source-branch`를 필수 검사로 등록하여, 검사 실패 시 병합이 차단됩니다.
- 기능 브랜치에서 `main`으로 직접 병합하지 않습니다. 긴급 수정도 `develop`을 거쳐 반영합니다.

---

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

---

## 💬 커밋 컨벤션

**커밋 헤더**를 붙여서 작성합니다.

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

---

## 🧑‍🎨 코드 컨벤션

### 📁 폴더 구조

```text
public/
├─ icons/               # svg 아이콘 (kebab-case)
├─ images/              # png 등 이미지
└─ fonts/               # woff2 폰트
src/
├─ main.tsx
├─ index.css            # Tailwind + 전역 토큰(@theme)
├─ routeTree.gen.ts     # 자동 생성 (직접 수정 금지)
├─ app/                 # root.tsx, router.tsx, routes.ts (앱 전체 설정)
├─ features/
│  ├─ request/
│  │  ├─ routes/        # 라우트 정의
│  │  ├─ pages/         # 페이지 컴포넌트
│  │  ├─ components/    # feature 전용 컴포넌트
│  │  ├─ api/           # axios 호출 함수
│  │  ├─ queries/       # useQuery 훅
│  │  ├─ mutations/     # useMutation 훅
│  │  ├─ hooks/         # 그 외 커스텀 훅
│  │  ├─ stores/        # Zustand 스토어
│  │  ├─ types/         # 타입 정의 + Zod 스키마
│  │  ├─ services/      # 데이터 변환 로직
│  │  ├─ constants/     # 상수
│  │  └─ utils/         # 순수 함수
│  └─ home, card, relation, situation ...   # 구조 동일 (필요한 폴더만 생성)
├─ shared/
│  ├─ api/              # axios 인스턴스, 공통 응답 타입
│  ├─ components/       # 공통 컴포넌트
│  ├─ stores/           # 공통 스토어
│  ├─ constants/        # 공통 상수
│  └─ utils/            # 공통 유틸
└─ test/                # 테스트 설정
```

> - `shared`는 `features`를 import하지 않습니다.
> - `features`끼리 서로 import하지 않습니다. 공통으로 필요하면 `shared`로 올립니다.
> - `pages/`, `components/` 안에는 **폴더를 만들지 않습니다.** (`shared/components/`도 동일)
> - 아이콘·이미지·폰트는 `public/`에만 추가합니다.

### 📌 파일명 규칙
> **모든 파일명은 `kebab-case`** 로 작성합니다.

| 폴더 | 네이밍 규칙 | 예시 |
| --- | --- | --- |
| `routes/` | TanStack Router 규칙 (`$param`, `.`으로 경로 구분) | `detail.$id.tsx`, `index.tsx` |
| `pages/` | 페이지명 | `request-detail.tsx` |
| `components/` | 역할 | `option-check.tsx`, `form.tsx` |
| `/icons, /images` | 간단한 설명 | `home-nav.svg` |
| `api/` | 기능/역할 + api | `login-api.ts` |
| `queries/` | 대상 + query | `detail-query.ts` |
| `mutations/` | 동작 + mutation | `send-mutation.ts` |
| `hooks/` | use + 기능/역할 | `use-timer.ts` |
| `stores/` | 기능 + store | `form-store.ts` |
| `types/` | 기능 + type | `form-type.ts` |
| `services/` | 기능/역할 + service | `requester-service.ts` |
| `constants/` | 기능 + constant | `request-constant.ts` |
| `utils/` | 기능/역할 | `date-format.ts` |
| 테스트 | 대상 파일명 + `.test` (대상 파일 옆에 위치) | `date-format.test.ts` |

### 🛣️ routes 규칙

- `routes/` 안에는 **라우트 정의 파일만** 둡니다.
- 라우트 파일에는 `createFileRoute`, `validateSearch`, 파라미터 파싱만 작성하고, **화면 코드는 `pages/`에 작성**합니다.

### 🧾 그 외 명명 규칙

> 페이지명을 억지로 포함할 필요는 없습니다.

| 구분 | 네이밍 규칙 | Case | 예시 |
| --- | --- | --- | --- |
| **컴포넌트명** | 파일명을 `PascalCase`로 변환 | `PascalCase` | `RecordCard` |
| **변수명** | 역할/의미 명시 | `camelCase` | `recordList` |
| **함수명** | 동작/기능 명시 | `camelCase` | `getRecord()` |
| **Boolean 변수** | `is` / `has` / `can` + 역할 | `camelCase` | `isLoading` |
| **상수명** | 역할/의미 명시 | `UPPER_SNAKE_CASE` | `MAX_FILE_SIZE` |
| **Hook명** | `use` + 관리하는 기능 | `camelCase` | `useRecord()` → 기록 상태/로직 관리<br>`useAuth()` → 로그인·인증 상태/로직 관리 |
| **Event Handler** | `handle` + 대상 + 동작 | `camelCase` | `handleRecordSave()` → 경비 기록 저장 |
| **타입/인터페이스** | 의미 명시, `I` 접두사 금지 | `PascalCase` | `RequestForm` |
| **Props 타입** | 컴포넌트명 + Props | `PascalCase` | `ButtonProps` |
| **상수 객체** | `as const` 사용 (enum 금지) | `UPPER_SNAKE_CASE` | `ERROR_CODES` |

---

### 🎨 Tailwind 규칙
> 스타일은 Tailwind만 사용하며 별도 CSS 파일(`.module.css`)을 만들지 않습니다. 전역 토큰은 `index.css`의 `@theme`에서 관리합니다.
- 조건부 클래스는 `cn()`을, 변형(variant)이 있는 컴포넌트는 `cva`를 사용합니다.
- 색상·폰트는 테마 토큰만 사용합니다. 임의 값(`text-[#1a2b3c]`)은 지양합니다.

### 🔷 TypeScript 규칙

- `any` 사용 금지 (불가피하면 `unknown` + 타입 좁히기)
- 타입만 가져올 때는 `import type`
- API 응답, 폼 값은 반드시 타입(또는 Zod 스키마)을 정의합니다.

---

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
