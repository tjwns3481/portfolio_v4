# Design System (디자인 시스템)

> 인터랙티브 포트폴리오 - 심플하고 세련된 디자인 가이드
> 디자인 감각 부족을 보완하기 위해 최대한 미니멀하게 접근

---

## MVP 캡슐

| # | 항목 | 내용 |
|---|------|------|
| 1 | 목표 | 더 좋은 연봉으로 이직하기 위한 차별화된 포트폴리오 사이트 |
| 2 | 페르소나 | HR 담당자 (기술을 모르지만 "우와" 반응을 유도해야 함) |
| 3 | 핵심 기능 | FEAT-1: 스크롤 시퀀스 애니메이션 + 인터렉션 요소 |
| 4 | 성공 지표 (노스스타) | 면접 요청 획득 |
| 5 | 입력 지표 | 1) 포트폴리오 링크 클릭률 2) 체류 시간 |
| 6 | 비기능 요구 | 모바일 반응형 지원, 초기 로딩 3초 이내 |
| 7 | Out-of-scope | 다크 모드, 다국어 지원, 블로그 기능 |
| 8 | Top 리스크 | 디자인 감각 부족으로 시각적 완성도 미달 |
| 9 | 완화/실험 | Awwwards, Dribbble 레퍼런스 참고 + 컬러/레이아웃 최소화 |
| 10 | 다음 단계 | 컬러 팔레트 및 레퍼런스 확정 |

---

## 1. 디자인 철학

### 1.1 핵심 가치

| 가치 | 설명 | 구현 방법 |
|------|------|----------|
| **미니멀** | 불필요한 요소 배제 | 여백 활용, 컬러 최소화 |
| **애니메이션 중심** | 움직임으로 시선 유도 | GSAP 스크롤 트리거 |
| **전문성** | 기술적 역량 어필 | 깔끔한 레이아웃, 정돈된 구조 |
| **접근성** | 누구나 편하게 | 명확한 대비, 적정 폰트 크기 |

### 1.2 디자인 원칙

1. **Less is More**: 색상과 요소를 최소화하여 실수 가능성 줄이기
2. **White Space is King**: 여백을 충분히 활용
3. **Animation as Differentiation**: 디자인보다 애니메이션으로 차별화
4. **Safe Choices**: 검증된 컬러 조합과 레이아웃 사용

### 1.3 참고 서비스 (레퍼런스)

| 사이트 | 참고할 점 | URL |
|--------|----------|-----|
| Awwwards 포트폴리오 | 스크롤 애니메이션, 레이아웃 | awwwards.com |
| Dribbble 포트폴리오 | 컬러 조합, 카드 디자인 | dribbble.com |
| Bruno Simon | 인터랙션, 창의적 요소 | bruno-simon.com |
| Brittany Chiang | 깔끔한 개발자 포트폴리오 | brittanychiang.com |

---

## 2. 컬러 팔레트

### 2.1 역할 기반 컬러 (옵션 A: 모노톤 + 포인트)

> 안전한 선택. 검정/회색 기반에 단일 포인트 컬러

| 역할 | 컬러명 | Hex | CSS Variable | 사용처 |
|------|--------|-----|--------------|--------|
| **Background** | Off White | `#FAFAFA` | `--color-bg` | 전체 배경 |
| **Surface** | White | `#FFFFFF` | `--color-surface` | 카드, 모달 |
| **Text Primary** | Almost Black | `#1A1A1A` | `--color-text` | 주요 텍스트 |
| **Text Secondary** | Gray | `#6B7280` | `--color-text-muted` | 보조 텍스트 |
| **Border** | Light Gray | `#E5E7EB` | `--color-border` | 구분선, 테두리 |
| **Primary** | Blue | `#2563EB` | `--color-primary` | 강조, 링크, 버튼 |
| **Primary Hover** | Dark Blue | `#1D4ED8` | `--color-primary-hover` | 호버 상태 |

### 2.2 역할 기반 컬러 (옵션 B: 다크 테마)

> 세련된 느낌. 어두운 배경에 밝은 텍스트

| 역할 | 컬러명 | Hex | CSS Variable | 사용처 |
|------|--------|-----|--------------|--------|
| **Background** | Dark | `#0A0A0A` | `--color-bg` | 전체 배경 |
| **Surface** | Dark Gray | `#171717` | `--color-surface` | 카드, 모달 |
| **Text Primary** | White | `#FAFAFA` | `--color-text` | 주요 텍스트 |
| **Text Secondary** | Gray | `#A1A1AA` | `--color-text-muted` | 보조 텍스트 |
| **Border** | Gray | `#27272A` | `--color-border` | 구분선, 테두리 |
| **Primary** | Cyan | `#06B6D4` | `--color-primary` | 강조, 링크, 버튼 |
| **Primary Hover** | Light Cyan | `#22D3EE` | `--color-primary-hover` | 호버 상태 |

### 2.3 피드백 컬러 (공통)

| 상태 | Hex | CSS Variable | 사용처 |
|------|-----|--------------|--------|
| **Success** | `#22C55E` | `--color-success` | 성공 상태 |
| **Warning** | `#EAB308` | `--color-warning` | 경고 |
| **Error** | `#EF4444` | `--color-error` | 오류 |
| **Info** | `#3B82F6` | `--color-info` | 정보 |

### 2.4 CSS 변수 정의

```css
:root {
  /* Option A: Light Theme */
  --color-bg: #FAFAFA;
  --color-surface: #FFFFFF;
  --color-text: #1A1A1A;
  --color-text-muted: #6B7280;
  --color-border: #E5E7EB;
  --color-primary: #2563EB;
  --color-primary-hover: #1D4ED8;

  /* Feedback */
  --color-success: #22C55E;
  --color-warning: #EAB308;
  --color-error: #EF4444;
  --color-info: #3B82F6;
}
```

---

## 3. 타이포그래피

### 3.1 폰트 패밀리

| 용도 | 폰트 | Fallback | 비고 |
|------|------|----------|------|
| 본문 | Pretendard | system-ui, -apple-system, sans-serif | 한글 최적화 |
| 영문 (선택) | Inter | sans-serif | 깔끔한 영문 |
| 코드 | JetBrains Mono | monospace | 코드 표시용 |

### 3.2 폰트 로드

```html
<!-- Pretendard -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css">
```

### 3.3 타입 스케일

| 이름 | 크기 | 굵기 | Line Height | CSS Variable | 용도 |
|------|------|------|-------------|--------------|------|
| **Display** | 48px / 3rem | 700 | 1.2 | `--text-display` | 히어로 타이틀 |
| **H1** | 36px / 2.25rem | 700 | 1.3 | `--text-h1` | 섹션 타이틀 |
| **H2** | 28px / 1.75rem | 600 | 1.3 | `--text-h2` | 서브 타이틀 |
| **H3** | 22px / 1.375rem | 600 | 1.4 | `--text-h3` | 카드 타이틀 |
| **Body Large** | 18px / 1.125rem | 400 | 1.6 | `--text-lg` | 강조 본문 |
| **Body** | 16px / 1rem | 400 | 1.6 | `--text-base` | 기본 본문 |
| **Small** | 14px / 0.875rem | 400 | 1.5 | `--text-sm` | 부가 정보 |
| **Caption** | 12px / 0.75rem | 400 | 1.5 | `--text-xs` | 캡션, 라벨 |

### 3.4 CSS 정의

```css
:root {
  --font-sans: 'Pretendard Variable', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', monospace;

  --text-display: 3rem;
  --text-h1: 2.25rem;
  --text-h2: 1.75rem;
  --text-h3: 1.375rem;
  --text-lg: 1.125rem;
  --text-base: 1rem;
  --text-sm: 0.875rem;
  --text-xs: 0.75rem;
}

body {
  font-family: var(--font-sans);
  font-size: var(--text-base);
  line-height: 1.6;
  color: var(--color-text);
}
```

---

## 4. 간격 시스템 (Spacing)

### 4.1 간격 스케일

| 이름 | 값 | CSS Variable | 용도 |
|------|-----|--------------|------|
| **xs** | 4px | `--space-xs` | 아이콘-텍스트 간격 |
| **sm** | 8px | `--space-sm` | 밀접한 요소 간격 |
| **md** | 16px | `--space-md` | 기본 간격 |
| **lg** | 24px | `--space-lg` | 요소 그룹 간격 |
| **xl** | 32px | `--space-xl` | 섹션 내 간격 |
| **2xl** | 48px | `--space-2xl` | 섹션 간 간격 |
| **3xl** | 64px | `--space-3xl` | 큰 섹션 구분 |
| **4xl** | 96px | `--space-4xl` | 섹션 패딩 (데스크탑) |
| **5xl** | 128px | `--space-5xl` | 히어로 섹션 |

### 4.2 섹션 패딩

| 브레이크포인트 | 좌우 패딩 | 상하 패딩 |
|----------------|----------|----------|
| Mobile (< 768px) | 24px | 64px |
| Tablet (768-1024px) | 48px | 80px |
| Desktop (> 1024px) | 80px | 96px |

---

## 5. 레이아웃

### 5.1 컨테이너

```css
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--space-lg);
}

@media (min-width: 768px) {
  .container {
    padding: 0 var(--space-2xl);
  }
}
```

### 5.2 그리드 시스템

| 용도 | 열 수 | Gap |
|------|------|-----|
| 프로젝트 카드 (Desktop) | 3열 | 24px |
| 프로젝트 카드 (Tablet) | 2열 | 20px |
| 프로젝트 카드 (Mobile) | 1열 | 16px |
| 스킬 목록 | 4열 → 2열 → 1열 | 16px |

---

## 6. 컴포넌트

### 6.1 버튼 (Button)

| 상태 | Primary | Secondary | Ghost |
|------|---------|-----------|-------|
| **기본** | 채움 배경 + 흰 텍스트 | 테두리 + Primary 텍스트 | 텍스트만 |
| **호버** | 배경 어둡게 | 배경 채움 (연하게) | 밑줄 |
| **포커스** | 포커스 링 (3px) | 포커스 링 | 포커스 링 |
| **비활성** | 50% 투명도 | 50% 투명도 | 50% 투명도 |

```css
.btn {
  display: inline-flex;
  align-items: center;
  gap: var(--space-sm);
  padding: 12px 24px;
  font-size: var(--text-base);
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s ease;
  cursor: pointer;
}

.btn-primary {
  background: var(--color-primary);
  color: white;
  border: none;
}

.btn-primary:hover {
  background: var(--color-primary-hover);
}

.btn-secondary {
  background: transparent;
  color: var(--color-primary);
  border: 1px solid var(--color-primary);
}

.btn-secondary:hover {
  background: rgba(37, 99, 235, 0.1);
}
```

### 6.2 카드 (Project Card)

```css
.project-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.project-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
}

.project-card__image {
  width: 100%;
  aspect-ratio: 16 / 10;
  object-fit: cover;
}

.project-card__content {
  padding: var(--space-lg);
}

.project-card__title {
  font-size: var(--text-h3);
  font-weight: 600;
  margin-bottom: var(--space-sm);
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}
```

### 6.3 태그 (Skill Tag)

```css
.tag {
  display: inline-block;
  padding: 4px 12px;
  font-size: var(--text-sm);
  background: rgba(37, 99, 235, 0.1);
  color: var(--color-primary);
  border-radius: 20px;
}
```

### 6.4 스킬 프로그레스 바

```css
.skill-progress {
  width: 100%;
  height: 8px;
  background: var(--color-border);
  border-radius: 4px;
  overflow: hidden;
}

.skill-progress__fill {
  height: 100%;
  background: var(--color-primary);
  border-radius: 4px;
  width: 0; /* GSAP으로 애니메이션 */
  transition: width 1s ease;
}
```

---

## 7. 애니메이션

### 7.1 기본 이징

```css
:root {
  --ease-out: cubic-bezier(0.16, 1, 0.3, 1);
  --ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
  --ease-bounce: cubic-bezier(0.34, 1.56, 0.64, 1);
}
```

### 7.2 트랜지션 기본값

```css
.transition-base {
  transition: all 0.3s var(--ease-out);
}

.transition-slow {
  transition: all 0.5s var(--ease-out);
}
```

### 7.3 스크롤 트리거 애니메이션 클래스

```css
/* 초기 상태 (애니메이션 전) */
.animate-on-scroll {
  opacity: 0;
  transform: translateY(30px);
}

/* GSAP에서 활성화 */
.animate-on-scroll.is-active {
  opacity: 1;
  transform: translateY(0);
}
```

---

## 8. 반응형 브레이크포인트

```css
/* Mobile First */
:root {
  --breakpoint-sm: 640px;
  --breakpoint-md: 768px;
  --breakpoint-lg: 1024px;
  --breakpoint-xl: 1280px;
}

/* 사용 예시 */
@media (min-width: 768px) {
  /* Tablet 이상 */
}

@media (min-width: 1024px) {
  /* Desktop 이상 */
}
```

---

## 9. 접근성 체크리스트

### 9.1 필수 (MVP)

- [ ] 색상 대비 4.5:1 이상 (텍스트)
- [ ] 색상 대비 3:1 이상 (큰 텍스트, 아이콘)
- [ ] 포커스 상태 명확히 표시 (`:focus-visible`)
- [ ] 클릭 영역 최소 44x44px
- [ ] `prefers-reduced-motion` 지원

### 9.2 포커스 스타일

```css
:focus-visible {
  outline: 3px solid var(--color-primary);
  outline-offset: 2px;
}

/* 마우스 클릭 시 포커스 링 숨기기 */
:focus:not(:focus-visible) {
  outline: none;
}
```

### 9.3 모션 줄이기 지원

```css
@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

---

## 10. 아이콘

### 10.1 추천 아이콘 라이브러리

| 라이브러리 | 특징 | URL |
|------------|------|-----|
| **Lucide** | 깔끔, 가벼움 | lucide.dev |
| **Feather** | 미니멀 | feathericons.com |
| **Simple Icons** | 브랜드 로고 | simpleicons.org |

### 10.2 아이콘 사용 규칙

- 크기: 20px (기본), 24px (큼)
- 색상: `currentColor` 상속
- 정렬: 텍스트와 수직 중앙 정렬

---

## Decision Log

| # | 결정 | 이유 | 날짜 |
|---|------|------|------|
| DS1 | 미니멀 디자인 | 디자인 감각 부족 보완, 실수 최소화 | - |
| DS2 | 모노톤 + 단일 포인트 컬러 | 안전한 컬러 조합 | - |
| DS3 | Pretendard 폰트 | 한글 최적화, 무료, 다양한 웨이트 | - |
| DS4 | 8px 기반 간격 | 일관된 시스템 | - |
