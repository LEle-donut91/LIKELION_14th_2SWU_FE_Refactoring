# GYEOT Frontend

2026 슈멋사 2팀 프로젝트의 프론트엔드 코드를 리팩토링한 레포지토리입니다. (개인 공부용)

## 개발 가이드

프로젝트 실행 방법과 팀 협업 규칙은 [CONTRIBUTING.md](./CONTRIBUTING.md)에서 확인할 수 있습니다.

## 📁 디렉터리 구조

```text
public/
├─ fonts/               # ttf 폰트
├─ icons/               # svg 아이콘
└─ images/              # png 등 이미지
src/
├─ routes/              # TanStack Router 라우트: index.tsx, detail.$id.tsx 등
│  ├─ __root.tsx
│  ├─ index.tsx
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ pages/               # 페이지 컴포넌트: request-detail-page.tsx 등
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ components/          # UI 컴포넌트: option-check.tsx 등
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ api/                 # axios 설정 및 API 호출: axios-instance.ts, detail-api.ts 등
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ queries/             # useQuery 훅: detail-query.ts 등
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ mocks/               # JSON 형식의 mock 데이터
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ mutations/           # useMutation 훅: send-mutation.ts 등
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ services/            # 서버 데이터 변환 로직: create-service.ts 등
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ hooks/               # 커스텀 훅: use-timer.ts 등
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ stores/              # Zustand 스토어: form-store.ts 등
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ constants/           # 상수 및 설정값: date-time.ts 등
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ utils/               # 유틸 함수: date-format.ts 등
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ types/               # 일반 타입: user-type.ts / DTO·Model 타입: user-data.ts
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ interfaces/          # 인터페이스 선언: user-interface.ts (DTO·Model 제외)
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ test/                # 테스트 설정
├─ main.tsx             # React 진입점, createRouter 및 Provider 설정
├─ index.css            # Tailwind + 전역 토큰(@theme)
└─ routeTree.gen.ts     # 자동 생성 (직접 수정 금지)
```

- `types/`의 `user-data.ts`에는 같은 리소스의 API 요청·응답 DTO와 프론트엔드에서 사용할 Model을 `type`으로 함께 선언합니다. 변환이 필요하지 않으면 DTO만 선언할 수 있습니다.
- `user-type.ts`에는 일반 타입을, `interfaces/`의 `user-interface.ts`에는 인터페이스를 선언합니다. Props는 선언 문법에 따라 각각의 폴더에 배치합니다.

## 🛠️ 기술 스택

### Core

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 언어 | TypeScript | 정적 타입 |
| 프레임워크 | React | UI 라이브러리 |
| 빌드 도구 | Vite | 개발 서버, 번들링 |
| 패키지 매니저 | pnpm | 의존성 관리 |
| 배포 | Vercel | 호스팅 |

### 라우팅 · 상태 관리 · 데이터

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 라우팅 | TanStack Router | 파일명 기반 라우팅 (도메인별 `routes/` 구성, 동적 경로는 `$id`·`$token` 사용) |
| 서버 상태 | TanStack Query | API 조회·캐싱·mutation |
| 클라이언트 상태 | Zustand | 요청 폼 입력값 등 |
| HTTP 클라이언트 | axios | API 호출, 토큰 재발급 인터셉터 |
| 검증 | Zod | 폼 검증, API 응답 타입 추론 |
| 날짜 | date-fns | 날짜 계산·포맷 (ko locale) |

### 스타일 · UI

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 스타일링 | Tailwind CSS v4 | 유틸리티 클래스, 전역 토큰(`@theme`) |
| 클래스 유틸 | clsx, tailwind-merge | 조건부 클래스(`cn`) |
| 모달 | react-modal | 모달 |
| 바텀시트 | react-modal-sheet | 바텀시트 |
| 애니메이션 | Motion | 바텀시트 애니메이션 의존성 |
| 토스트 | Sonner | 토스트 알림 |
| 스켈레톤 로딩 | react-loading-skeleton | GET 요청의 로딩 UI |
| 로딩 스피너 | react-spinner | POST·DELETE·PATCH 요청의 로딩 UI |

### 품질 · 개발 도구

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 린트 | ESLint | TypeScript·React Hooks·import 순서 및 도메인 간 참조 규칙 검사 |
| 포맷 | Prettier | 코드 포맷, Tailwind 클래스 정렬 |
| 테스트 | Vitest, Testing Library | 유틸·검증 로직 단위 테스트 |
| API 모킹 | MSW | 테스트·개발용 API 목 서버 |
