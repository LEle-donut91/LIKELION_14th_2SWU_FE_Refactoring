# GYEOT Frontend

2026 슈멋사 2팀 프로젝트의 프론트엔드 코드를 리팩토링한 레포지토리입니다. (개인 공부용)

## 개발 가이드

프로젝트 실행 방법과 팀 협업 규칙은 [CONTRIBUTING.md](./CONTRIBUTING.md)에서 확인할 수 있습니다.

## 📁 디렉터리 구조

```text
public/
├─ fonts/               # woff2 폰트
├─ icons/               # svg 아이콘
└─ images/              # png 등 이미지
src/
├─ routes/              # 라우트 정의
│  ├─ __root.tsx
│  ├─ index.tsx
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ pages/               # 페이지 컴포넌트
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ components/
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ network/             # 서버 통신 관련
│  ├─ api/              # axios 설정 + 도메인별 API 호출 함수
│  │  ├─ shared/
│  │  ├─ home/
│  │  ├─ request/
│  │  ├─ relation/
│  │  ├─ card/
│  │  └─ situation/
│  ├─ queries/          # useQuery 훅
│  │  ├─ shared/
│  │  ├─ home/
│  │  ├─ request/
│  │  ├─ relation/
│  │  ├─ card/
│  │  └─ situation/
│  ├─ mocks/            # MSW 핸들러
│  │  ├─ shared/
│  │  ├─ home/
│  │  ├─ request/
│  │  ├─ relation/
│  │  ├─ card/
│  │  └─ situation/
│  ├─ mutations/        # useMutation 훅
│  │  ├─ shared/
│  │  ├─ home/
│  │  ├─ request/
│  │  ├─ relation/
│  │  ├─ card/
│  │  └─ situation/
│  ├─ services/         # 서버 데이터 변환 로직
│  │  ├─ shared/
│  │  ├─ home/
│  │  ├─ request/
│  │  ├─ relation/
│  │  ├─ card/
│  │  └─ situation/
│  └─ types/            # API 요청·응답 정의: xxx.type.ts, xxx.interface.ts
│     ├─ shared/
│     ├─ home/
│     ├─ request/
│     ├─ relation/
│     ├─ card/
│     └─ situation/
├─ hooks/               # 커스텀 훅
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ stores/              # Zustand 스토어
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ constants/           # 상수
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ utils/               # 유틸 함수
│  ├─ shared/           
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ types/               # 서버 통신 외 타입 정의: xxx.type.ts, xxx.interface.ts
│  ├─ shared/
│  ├─ home/
│  ├─ request/
│  ├─ relation/
│  ├─ card/
│  └─ situation/
├─ test/                # 테스트 설정
├─ App.tsx
├─ main.tsx
├─ router.tsx           # createRouter
├─ index.css            # Tailwind + 전역 토큰(@theme)
└─ routeTree.gen.ts     # 자동 생성 (직접 수정 금지)
```

## 🛠️ 기술 스택

### Core

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 언어 | TypeScript (strict) | 정적 타입 |
| 프레임워크 | React | UI 라이브러리 |
| 빌드 도구 | Vite | 개발 서버, 번들링 |
| 패키지 매니저 | pnpm | 의존성 관리 |
| 배포 | Vercel | 호스팅 |

### 라우팅 · 상태 관리 · 데이터

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 라우팅 | TanStack Router | 파일명 기반 라우팅 (도메인별 `routes/` 구성, 동적 경로는 `$id`·`$token` 사용) |
| 서버 상태 | TanStack Query | API 조회·캐싱·뮤테이션 |
| 클라이언트 상태 | Zustand | 폼 입력, 토스트 등 UI 상태 |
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

### 품질 · 테스트

| 구분 | 기술 | 용도 |
| --- | --- | --- |
| 린트 | ESLint | 코드 규칙, 파일명 규칙 검사 |
| 포맷 | Prettier | 코드 포맷, Tailwind 클래스 정렬 |
| 테스트 | Vitest, Testing Library | 유틸·검증 로직 단위 테스트 |
| API 모킹 | MSW | 테스트·개발용 API 목 서버 |
