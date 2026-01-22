# Coding Convention (코딩 컨벤션)

> 인터랙티브 포트폴리오 - 수정하기 쉬운 코드를 위한 가이드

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
| 10 | 다음 단계 | 개발 환경 세팅 |

---

## 1. 핵심 원칙

### 1.1 수정하기 쉬운 코드

당신이 나중에 수정해야 할 코드이므로:

- **명확한 파일/폴더 구조**: 어디에 뭐가 있는지 바로 찾을 수 있게
- **의미 있는 이름**: 변수명, 함수명, 클래스명을 보면 역할을 알 수 있게
- **주석은 "왜"에 집중**: 무엇을 하는지보다 왜 이렇게 했는지
- **작은 단위로 분리**: 하나의 파일/함수가 하나의 역할만

### 1.2 일관성

- 한 번 정한 규칙은 전체에서 동일하게
- 네이밍, 들여쓰기, 파일 구조 모두 통일

---

## 2. 디렉토리 구조

```
portfolio/
├── index.html                 # 메인 HTML
│
├── assets/
│   ├── css/
│   │   ├── style.css          # 메인 CSS (또는 컴파일된 결과)
│   │   └── modules/           # CSS 모듈 (선택)
│   │       ├── _variables.css
│   │       ├── _reset.css
│   │       ├── _typography.css
│   │       ├── _layout.css
│   │       ├── _components.css
│   │       └── _animations.css
│   │
│   ├── js/
│   │   ├── main.js            # 진입점
│   │   ├── data/
│   │   │   └── data.js        # 콘텐츠 데이터
│   │   ├── modules/
│   │   │   ├── animations.js  # GSAP 애니메이션
│   │   │   ├── interactions.js # 인터랙션 로직
│   │   │   └── utils.js       # 유틸리티 함수
│   │   └── vendor/            # 외부 라이브러리 (선택)
│   │
│   ├── images/
│   │   ├── projects/          # 프로젝트 이미지
│   │   ├── icons/             # 아이콘 SVG
│   │   └── profile/           # 프로필 이미지
│   │
│   └── fonts/                 # 로컬 폰트 (선택)
│
├── docs/
│   └── planning/              # 기획 문서
│
├── .gitignore
├── package.json               # (빌드 도구 사용 시)
└── README.md
```

---

## 3. HTML 컨벤션

### 3.1 시맨틱 구조

```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <!-- Meta, CSS -->
</head>
<body>
  <header class="header">
    <!-- 헤더 (선택) -->
  </header>

  <main class="main">
    <section class="section section--hero" id="hero">
      <!-- 히어로 섹션 -->
    </section>

    <section class="section section--about" id="about">
      <!-- 자기소개 섹션 -->
    </section>

    <section class="section section--skills" id="skills">
      <!-- 스킬 섹션 -->
    </section>

    <section class="section section--projects" id="projects">
      <!-- 프로젝트 섹션 -->
    </section>

    <section class="section section--contact" id="contact">
      <!-- 연락처 섹션 -->
    </section>
  </main>

  <footer class="footer">
    <!-- 푸터 -->
  </footer>

  <!-- Scripts -->
  <script type="module" src="assets/js/main.js"></script>
</body>
</html>
```

### 3.2 HTML 네이밍 규칙

| 요소 | 규칙 | 예시 |
|------|------|------|
| 섹션 ID | kebab-case | `id="about"` |
| 클래스 | BEM (Block__Element--Modifier) | `class="card__title"` |
| 데이터 속성 | `data-*` | `data-animate="fade-up"` |

### 3.3 BEM 네이밍 예시

```html
<!-- Block -->
<article class="project-card">
  <!-- Element -->
  <img class="project-card__image" src="..." alt="...">
  <div class="project-card__content">
    <h3 class="project-card__title">프로젝트명</h3>
    <p class="project-card__description">설명</p>
    <!-- Modifier -->
    <span class="project-card__tag project-card__tag--primary">HTML</span>
  </div>
</article>
```

---

## 4. CSS 컨벤션

### 4.1 CSS 파일 구조

```css
/* ===================================
   1. Variables (변수)
   =================================== */
:root {
  /* Colors */
  --color-bg: #FAFAFA;
  --color-text: #1A1A1A;
  /* ... */

  /* Typography */
  --font-sans: 'Pretendard Variable', sans-serif;
  /* ... */

  /* Spacing */
  --space-sm: 8px;
  --space-md: 16px;
  /* ... */
}

/* ===================================
   2. Reset / Base
   =================================== */
*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* ===================================
   3. Typography
   =================================== */
body {
  font-family: var(--font-sans);
  /* ... */
}

/* ===================================
   4. Layout
   =================================== */
.container { /* ... */ }
.section { /* ... */ }

/* ===================================
   5. Components
   =================================== */
/* 5.1 Buttons */
.btn { /* ... */ }

/* 5.2 Cards */
.project-card { /* ... */ }

/* ===================================
   6. Sections (섹션별 스타일)
   =================================== */
/* 6.1 Hero */
.section--hero { /* ... */ }

/* 6.2 About */
.section--about { /* ... */ }

/* ===================================
   7. Utilities
   =================================== */
.visually-hidden { /* ... */ }
.animate-on-scroll { /* ... */ }

/* ===================================
   8. Media Queries
   =================================== */
@media (min-width: 768px) { /* Tablet */ }
@media (min-width: 1024px) { /* Desktop */ }
```

### 4.2 CSS 네이밍 규칙

| 유형 | 규칙 | 예시 |
|------|------|------|
| 클래스 | kebab-case | `.project-card` |
| BEM Element | `__` 구분 | `.project-card__title` |
| BEM Modifier | `--` 구분 | `.project-card--featured` |
| CSS 변수 | `--` prefix | `--color-primary` |
| 섹션 | `.section--{name}` | `.section--hero` |
| 유틸리티 | 기능 설명 | `.visually-hidden` |

### 4.3 선언 순서

```css
.example {
  /* 1. 위치/레이아웃 */
  position: relative;
  display: flex;
  z-index: 1;

  /* 2. 박스 모델 */
  width: 100%;
  padding: var(--space-md);
  margin: 0;

  /* 3. 타이포그래피 */
  font-size: var(--text-base);
  color: var(--color-text);

  /* 4. 배경/테두리 */
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 8px;

  /* 5. 기타 (트랜지션, 애니메이션) */
  transition: all 0.3s ease;
}
```

---

## 5. JavaScript 컨벤션

### 5.1 파일 구조

```javascript
// main.js - 진입점
import portfolioData from './data/data.js';
import { initAnimations } from './modules/animations.js';
import { initInteractions } from './modules/interactions.js';

document.addEventListener('DOMContentLoaded', () => {
  initAnimations();
  initInteractions();
});
```

```javascript
// modules/animations.js
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * 모든 스크롤 애니메이션 초기화
 */
export function initAnimations() {
  initHeroAnimation();
  initSectionAnimations();
  initProjectCardAnimations();
}

/**
 * 히어로 섹션 애니메이션
 */
function initHeroAnimation() {
  // ...
}

// ...
```

### 5.2 네이밍 규칙

| 유형 | 규칙 | 예시 |
|------|------|------|
| 변수 | camelCase | `projectData` |
| 상수 | UPPER_SNAKE_CASE | `MAX_PROJECTS` |
| 함수 | camelCase, 동사로 시작 | `getProjectById()` |
| 클래스 | PascalCase | `ProjectCard` |
| 파일 | camelCase (또는 kebab-case) | `animations.js` |
| 이벤트 핸들러 | `handle` prefix | `handleClick()` |
| boolean | `is`, `has`, `should` prefix | `isLoaded` |

### 5.3 함수 작성 규칙

```javascript
/**
 * 프로젝트 카드 애니메이션 초기화
 * - 스크롤 트리거로 순차 등장
 *
 * @param {string} selector - 카드 셀렉터
 * @param {Object} options - 옵션
 */
function initProjectCardAnimations(selector = '.project-card', options = {}) {
  const cards = document.querySelectorAll(selector);

  if (!cards.length) return; // 얼리 리턴

  const defaults = {
    stagger: 0.2,
    duration: 0.8,
  };

  const config = { ...defaults, ...options };

  gsap.from(cards, {
    scrollTrigger: {
      trigger: selector,
      start: 'top 80%',
    },
    y: 50,
    opacity: 0,
    duration: config.duration,
    stagger: config.stagger,
  });
}
```

### 5.4 코드 스타일

```javascript
// 한 줄이 80자를 넘으면 줄바꿈
gsap.to('.element', {
  duration: 1,
  x: 100,
  ease: 'power2.out',
  scrollTrigger: {
    trigger: '.trigger',
    start: 'top 80%',
  },
});

// 단순한 조건문
if (condition) return;

// 복잡한 조건문
if (condition) {
  // 여러 줄 코드
}

// 삼항 연산자는 간단한 경우만
const value = condition ? 'a' : 'b';

// 화살표 함수
const handleClick = (e) => {
  // ...
};

// 배열/객체 구조 분해
const { title, description } = project;
const [first, ...rest] = items;
```

---

## 6. 주석 가이드

### 6.1 주석 종류

```javascript
// ===================================
// 섹션 구분 주석 (CSS, JS)
// ===================================

/**
 * JSDoc 함수 설명
 * @param {string} id - 프로젝트 ID
 * @returns {Object} 프로젝트 데이터
 */

// 한 줄 설명

/*
 * 여러 줄 설명
 * 두 번째 줄
 */

// TODO: 나중에 할 일
// FIXME: 고쳐야 할 것
// NOTE: 참고 사항
```

### 6.2 주석 작성 원칙

```javascript
// ❌ 나쁜 주석 (무엇을 하는지)
// 요소를 선택한다
const el = document.querySelector('.element');

// ✅ 좋은 주석 (왜 이렇게 하는지)
// Safari에서 will-change 버그가 있어서 직접 transform 속성 사용
const el = document.querySelector('.element');
```

---

## 7. GSAP 애니메이션 가이드

### 7.1 기본 패턴

```javascript
// 1. 단일 요소 애니메이션
gsap.to('.element', {
  duration: 1,
  x: 100,
  ease: 'power2.out',
});

// 2. 스크롤 트리거 애니메이션
gsap.from('.element', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top 80%',
    end: 'bottom 20%',
    toggleActions: 'play none none reverse',
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
});

// 3. 타임라인 (순차 애니메이션)
const tl = gsap.timeline({
  scrollTrigger: {
    trigger: '.section',
    start: 'top 60%',
  },
});

tl.from('.title', { y: 30, opacity: 0 })
  .from('.description', { y: 30, opacity: 0 }, '-=0.3')
  .from('.items', { y: 30, opacity: 0, stagger: 0.1 }, '-=0.3');
```

### 7.2 재사용 가능한 애니메이션 함수

```javascript
/**
 * 페이드 업 애니메이션
 * @param {string} selector - 요소 선택자
 * @param {Object} triggerOptions - ScrollTrigger 옵션
 */
export function fadeUp(selector, triggerOptions = {}) {
  const defaults = {
    trigger: selector,
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  };

  gsap.from(selector, {
    scrollTrigger: { ...defaults, ...triggerOptions },
    y: 30,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
  });
}

// 사용
fadeUp('.section--about .content');
fadeUp('.section--skills .skill-item', { start: 'top 90%' });
```

---

## 8. Git 컨벤션

### 8.1 커밋 메시지

```
<type>: <subject>

<body> (선택)
```

**Type:**
- `feat`: 새 기능
- `fix`: 버그 수정
- `style`: 스타일 변경 (CSS, 포맷팅)
- `refactor`: 리팩토링
- `docs`: 문서
- `chore`: 기타 (빌드, 설정)

**예시:**
```
feat: 프로젝트 섹션 스크롤 애니메이션 구현

- GSAP ScrollTrigger로 카드 순차 등장
- 호버 시 확대 효과 추가
```

### 8.2 브랜치 (선택)

```
main           # 배포용
└── develop    # 개발용
    ├── feat/hero-animation
    ├── feat/project-section
    └── fix/mobile-responsive
```

---

## 9. 품질 체크리스트

### 9.1 코드 작성 후

- [ ] 콘솔 에러 없음
- [ ] 사용하지 않는 코드 삭제
- [ ] 주석으로 의도 설명 (필요한 경우)
- [ ] 함수/변수명이 명확함

### 9.2 배포 전

- [ ] 모든 링크 동작 확인
- [ ] 이미지 최적화 (WebP)
- [ ] Lighthouse 점수 확인 (> 80)
- [ ] 크로스 브라우저 테스트
- [ ] 모바일 테스트

### 9.3 유용한 VSCode 확장

| 확장 | 용도 |
|------|------|
| ESLint | JS 린팅 |
| Prettier | 코드 포맷팅 |
| Live Server | 로컬 서버 |
| Auto Rename Tag | HTML 태그 자동 수정 |

---

## 10. 수정 시 참고

### 10.1 콘텐츠 수정

1. `assets/js/data/data.js` 파일 열기
2. 해당 섹션 데이터 수정
3. 브라우저에서 확인

### 10.2 스타일 수정

1. `assets/css/style.css` (또는 모듈 파일) 열기
2. 해당 섹션 찾기 (주석으로 구분됨)
3. CSS 변수 활용하여 수정

### 10.3 애니메이션 수정

1. `assets/js/modules/animations.js` 열기
2. 해당 함수 찾기
3. GSAP 속성 조정
   - `duration`: 애니메이션 시간
   - `ease`: 이징 함수
   - `stagger`: 순차 딜레이

---

## Decision Log

| # | 결정 | 이유 | 날짜 |
|---|------|------|------|
| C1 | BEM 네이밍 | 명확한 구조, 충돌 방지 | - |
| C2 | CSS 변수 활용 | 일관된 스타일, 수정 용이 | - |
| C3 | 모듈 분리 | 파일별 역할 명확, 찾기 쉬움 | - |
| C4 | JSDoc 주석 | 함수 역할 파악 용이 | - |
