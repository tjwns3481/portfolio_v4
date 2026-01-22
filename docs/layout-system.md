# Layout System Documentation

> @TASK T1.2 - 반응형 그리드 및 레이아웃 CSS
> @SPEC docs/planning/00-contract.md#css-layout
> @TEST tests/styles/layout.test.js

## 개요

포트폴리오 프로젝트의 반응형 레이아웃 시스템입니다. Mobile-First 접근 방식으로 설계되었으며, CSS Grid와 Flexbox를 활용하여 현대적이고 유연한 레이아웃을 제공합니다.

## 파일 구조

```
assets/css/
├── _variables.css    # CSS 변수 (색상, 간격, 타이포그래피)
├── _layout.css       # 레이아웃 시스템 (이 문서의 주제)
└── style.css         # 메인 스타일시트 (모든 CSS import)
```

## 브레이크포인트

Mobile-First 접근 방식으로 다음 브레이크포인트를 사용합니다:

| 디바이스 | 최소 너비 | 미디어 쿼리 |
|----------|----------|------------|
| 모바일 (기본) | 0px | - |
| 태블릿 | 768px | `@media (min-width: 768px)` |
| 데스크톱 | 1024px | `@media (min-width: 1024px)` |

## 컨테이너 시스템

### `.container`

콘텐츠를 중앙 정렬하고 최대 너비를 제한합니다.

```html
<div class="container">
  <!-- 콘텐츠 -->
</div>
```

**특징:**
- 최대 너비: 1200px
- 자동 중앙 정렬 (margin: auto)
- 반응형 패딩:
  - 모바일: 16px
  - 태블릿: 24px
  - 데스크톱: 32px

### 컨테이너 변형

| 클래스 | 최대 너비 | 용도 |
|--------|----------|------|
| `.container` | 1200px | 기본 (대부분의 섹션) |
| `.container-narrow` | 800px | 텍스트 위주 콘텐츠 |
| `.container-wide` | 1400px | 넓은 레이아웃 필요 시 |
| `.container-fluid` | 100% | 전체 너비 |

## 섹션 레이아웃

### `.section`

페이지의 주요 섹션에 사용하는 클래스입니다.

```html
<section class="section">
  <div class="container">
    <!-- 콘텐츠 -->
  </div>
</section>
```

**반응형 패딩:**
- 모바일: 48px (상하)
- 태블릿: 64px
- 데스크톱: 96px

### 섹션 변형

```html
<!-- 컴팩트 섹션 (패딩 작음) -->
<section class="section-compact">...</section>

<!-- 히어로 섹션 (100vh, 수직 중앙 정렬) -->
<section class="section-hero">...</section>
```

### `.section-title`

섹션 제목 스타일입니다.

```html
<h2 class="section-title">섹션 제목</h2>
```

**특징:**
- 중앙 정렬
- 반응형 폰트 크기: 2rem (모바일) → 3rem (데스크톱)
- 하단 마진: 32px (모바일), 48px (태블릿+)

## 그리드 시스템

### CSS Grid 기본

```html
<div class="grid">
  <div>아이템 1</div>
  <div>아이템 2</div>
  <div>아이템 3</div>
</div>
```

### 그리드 열 설정

```html
<!-- 고정 열 -->
<div class="grid grid-cols-1">1열</div>
<div class="grid grid-cols-2">2열</div>
<div class="grid grid-cols-3">3열</div>
<div class="grid grid-cols-4">4열</div>

<!-- 반응형 열 (모바일 1열 → 태블릿 2열) -->
<div class="grid grid-cols-1 grid-cols-md-2">...</div>

<!-- 반응형 열 (모바일 1열 → 태블릿 2열 → 데스크톱 4열) -->
<div class="grid grid-cols-1 grid-cols-md-2 grid-cols-lg-4">...</div>
```

### Card Grid (권장)

Skills, Projects 등 카드 레이아웃에 최적화된 그리드입니다.

```html
<div class="card-grid">
  <div class="card">카드 1</div>
  <div class="card">카드 2</div>
  <div class="card">카드 3</div>
</div>
```

**반응형 동작:**
- 모바일 (375px+): 1열
- 태블릿 (768px+): 2열, gap 32px
- 데스크톱 (1024px+): 3열

### Auto-fit Grid

최소/최대 너비를 지정하여 자동으로 열 개수를 조정합니다.

```html
<!-- 최소 280px, 가능한 만큼 열 생성 -->
<div class="grid-auto-fit">
  <div>아이템</div>
  <div>아이템</div>
</div>
```

### Grid Gap

```html
<div class="grid grid-gap-sm">gap: 8px</div>
<div class="grid grid-gap-md">gap: 16px</div>
<div class="grid grid-gap-lg">gap: 24px (기본)</div>
<div class="grid grid-gap-xl">gap: 32px</div>
```

## Flexbox 시스템

### 기본 Flex

```html
<div class="flex">
  <div>아이템 1</div>
  <div>아이템 2</div>
</div>
```

### Flex 방향

```html
<div class="flex flex-row">가로 배치 (기본)</div>
<div class="flex flex-col">세로 배치</div>

<!-- 반응형: 모바일 세로, 태블릿+ 가로 -->
<div class="flex flex-col flex-md-row">...</div>
```

### Flex Wrap

```html
<div class="flex flex-wrap">여러 줄 허용</div>
<div class="flex flex-nowrap">한 줄 유지</div>
```

### 정렬

```html
<!-- justify-content (주축) -->
<div class="flex justify-start">왼쪽 정렬</div>
<div class="flex justify-center">중앙 정렬</div>
<div class="flex justify-end">오른쪽 정렬</div>
<div class="flex justify-between">양쪽 정렬</div>

<!-- align-items (교차축) -->
<div class="flex items-start">위쪽 정렬</div>
<div class="flex items-center">중앙 정렬</div>
<div class="flex items-end">아래쪽 정렬</div>
```

### Gap

```html
<div class="flex gap-sm">8px</div>
<div class="flex gap-md">16px</div>
<div class="flex gap-lg">24px</div>
<div class="flex gap-xl">32px</div>
```

## 네비게이션 레이아웃

### Nav Container

```html
<nav class="nav-container">
  <div class="logo">Logo</div>

  <!-- 햄버거 버튼 (모바일에서만 표시) -->
  <button class="hamburger" aria-label="메뉴 열기">
    <span></span>
    <span></span>
    <span></span>
  </button>

  <!-- 메뉴 (데스크톱: 가로, 모바일: 세로 + 숨김) -->
  <div class="nav-menu">
    <a href="#home">Home</a>
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
  </div>
</nav>
```

### Mobile Navigation

모바일에서는 전체 화면 사이드바로 표시됩니다.

```html
<nav class="nav-mobile" id="mobile-nav">
  <a href="#home">Home</a>
  <a href="#about">About</a>
</nav>
```

**JavaScript로 토글:**
```javascript
const mobileNav = document.getElementById('mobile-nav');
mobileNav.classList.toggle('is-open');
```

## 반응형 유틸리티

### 가시성 제어

```html
<!-- 태블릿 이상에서만 표시 -->
<div class="hidden-mobile">데스크톱 전용</div>

<!-- 모바일에서만 표시 -->
<div class="hidden-desktop">모바일 전용</div>

<!-- 태블릿에서만 숨김 -->
<div class="hidden-tablet">태블릿에서 숨김</div>
```

### 텍스트 정렬

```html
<p class="text-center">중앙 정렬</p>
<p class="text-left">왼쪽 정렬</p>
<p class="text-right">오른쪽 정렬</p>

<!-- 반응형 정렬 -->
<p class="text-center text-md-left">
  모바일: 중앙, 태블릿+: 왼쪽
</p>
```

## 간격 유틸리티

### Margin

```html
<!-- Margin Top -->
<div class="mt-0">0px</div>
<div class="mt-sm">4px</div>
<div class="mt-md">16px</div>
<div class="mt-lg">24px</div>
<div class="mt-xl">32px</div>

<!-- Margin Bottom -->
<div class="mb-sm">4px</div>
<div class="mb-md">16px</div>
<div class="mb-lg">24px</div>
<div class="mb-xl">32px</div>

<!-- Margin Y (상하) -->
<div class="my-md">상하 16px</div>
<div class="my-lg">상하 24px</div>
```

### Padding

```html
<!-- Padding Top -->
<div class="pt-md">16px</div>
<div class="pt-lg">24px</div>
<div class="pt-xl">32px</div>

<!-- Padding Bottom -->
<div class="pb-md">16px</div>
<div class="pb-lg">24px</div>

<!-- Padding Y (상하) -->
<div class="py-md">상하 16px</div>
<div class="py-lg">상하 24px</div>
```

## 사용 예시

### 전형적인 페이지 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <link rel="stylesheet" href="/assets/css/style.css">
</head>
<body>

  <!-- 히어로 섹션 -->
  <section class="section-hero">
    <div class="container">
      <h1 class="section-title">Portfolio</h1>
      <p class="text-center">프론트엔드 개발자</p>
    </div>
  </section>

  <!-- About 섹션 -->
  <section class="section">
    <div class="container">
      <h2 class="section-title">About Me</h2>
      <p>소개 내용...</p>
    </div>
  </section>

  <!-- Skills 섹션 (카드 그리드) -->
  <section class="section">
    <div class="container">
      <h2 class="section-title">Skills</h2>
      <div class="card-grid">
        <div class="card">HTML/CSS</div>
        <div class="card">JavaScript</div>
        <div class="card">React</div>
      </div>
    </div>
  </section>

  <!-- Projects 섹션 -->
  <section class="section">
    <div class="container">
      <h2 class="section-title">Projects</h2>
      <div class="grid grid-cols-1 grid-cols-md-2 grid-gap-lg">
        <div class="project-card">프로젝트 1</div>
        <div class="project-card">프로젝트 2</div>
      </div>
    </div>
  </section>

</body>
</html>
```

## 테스트

테스트 파일: `tests/styles/layout.test.js`

```bash
# 테스트 실행
npm test

# 빌드 검증
npm run build
```

**테스트 커버리지:**
- ✅ 컨테이너 max-width 및 패딩
- ✅ 섹션 패딩 (모바일/태블릿/데스크톱)
- ✅ 그리드 레이아웃 클래스
- ✅ Flexbox 유틸리티
- ✅ 반응형 breakpoints
- ✅ 네비게이션 레이아웃
- ✅ 간격 유틸리티

## 데모

`layout-demo.html` 파일을 브라우저에서 열어 모든 레이아웃 컴포넌트의 동작을 확인할 수 있습니다.

```bash
# 개발 서버 실행
npm run dev

# 브라우저에서 /layout-demo.html 접속
```

## 디자인 원칙

1. **Mobile-First**: 모바일 스타일을 기본으로 작성하고 큰 화면에서 확장
2. **8px Grid System**: 모든 간격은 8px의 배수 사용 (--spacing-* 변수)
3. **시맨틱 클래스**: 역할을 명확히 하는 클래스명 사용
4. **유틸리티 우선**: 반복적인 스타일은 유틸리티 클래스로 제공
5. **접근성 우선**: ARIA 속성 및 시맨틱 HTML 권장

## 브라우저 지원

- Chrome (최신)
- Firefox (최신)
- Safari (최신)
- Edge (최신)
- iOS Safari 12+
- Android Chrome 최신

CSS Grid와 Flexbox를 사용하므로 IE11은 지원하지 않습니다.

## 다음 단계

- [ ] T1.3: 컴포넌트 스타일 (버튼, 카드, 입력 필드)
- [ ] T1.4: 섹션별 스타일 (Hero, About, Skills, Projects)
- [ ] T1.5: 애니메이션 통합 (GSAP + CSS 트랜지션)

## 참고 자료

- [CSS Grid Layout MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- [Flexbox MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Flexible_Box_Layout)
- [Responsive Web Design Basics](https://web.dev/responsive-web-design-basics/)
