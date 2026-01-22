# TASKS: 인터랙티브 포트폴리오

> TDD 워크플로우 기반 태스크 목록
> 정적 포트폴리오 사이트 (Vanilla JS + GSAP)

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

---

## 마일스톤 개요

| 마일스톤 | 설명 | 태스크 수 | 예상 Phase |
|----------|------|-----------|------------|
| M0 | 프로젝트 셋업 | 4 | Phase 0 |
| M1 | 기본 구조 & 레이아웃 | 3 | Phase 1 |
| M2 | 히어로 섹션 + 애니메이션 | 3 | Phase 2 |
| M3 | About 섹션 | 2 | Phase 3 |
| M4 | Skills 섹션 | 2 | Phase 4 |
| M5 | Projects 섹션 | 3 | Phase 5 |
| M6 | Contact 섹션 & 마무리 | 3 | Phase 6 |

---

## 병렬 실행 가능 태스크

| Phase | 병렬 가능 | 비고 |
|-------|-----------|------|
| Phase 0 | T0.1 → T0.2 → T0.3 → T0.4 | 순차 실행 |
| Phase 1 | T1.1 → T1.2 → T1.3 | 순차 실행 (HTML 구조 의존) |
| Phase 2 | T2.1, T2.2 병렬 → T2.3 | 히어로 CSS/JS 병렬 가능 |
| Phase 3 | T3.1, T3.2 병렬 | About CSS/애니메이션 병렬 |
| Phase 4 | T4.1, T4.2 병렬 | Skills CSS/애니메이션 병렬 |
| Phase 5 | T5.1 → T5.2, T5.3 병렬 | 카드 후 모달/애니메이션 병렬 |
| Phase 6 | T6.1 → T6.2 → T6.3 | 순차 실행 |

---

## 의존성 그래프

```mermaid
flowchart TD
    subgraph M0["M0: 프로젝트 셋업"]
        T0.1[T0.1 디렉토리 구조] --> T0.2[T0.2 CSS 변수/리셋]
        T0.2 --> T0.3[T0.3 데이터 파일]
        T0.3 --> T0.4[T0.4 GSAP 설정]
    end

    subgraph M1["M1: 기본 구조"]
        T1.1[T1.1 HTML 시맨틱 구조]
        T1.2[T1.2 반응형 레이아웃]
        T1.3[T1.3 타이포그래피]
    end

    subgraph M2["M2: 히어로 섹션"]
        T2.1[T2.1 히어로 스타일]
        T2.2[T2.2 텍스트 애니메이션]
        T2.3[T2.3 스크롤 인디케이터]
    end

    subgraph M3["M3: About 섹션"]
        T3.1[T3.1 About 레이아웃]
        T3.2[T3.2 About 애니메이션]
    end

    subgraph M4["M4: Skills 섹션"]
        T4.1[T4.1 Skills 카드/바]
        T4.2[T4.2 Skills 애니메이션]
    end

    subgraph M5["M5: Projects 섹션"]
        T5.1[T5.1 프로젝트 카드]
        T5.2[T5.2 프로젝트 모달]
        T5.3[T5.3 Projects 애니메이션]
    end

    subgraph M6["M6: Contact & 마무리"]
        T6.1[T6.1 Contact 섹션]
        T6.2[T6.2 성능 최적화]
        T6.3[T6.3 배포]
    end

    T0.4 --> T1.1
    T1.1 --> T1.2 --> T1.3
    T1.3 --> T2.1
    T1.3 --> T2.2
    T2.1 --> T2.3
    T2.2 --> T2.3
    T2.3 --> T3.1
    T2.3 --> T3.2
    T3.1 --> T4.1
    T3.2 --> T4.2
    T4.1 --> T5.1
    T4.2 --> T5.3
    T5.1 --> T5.2
    T5.1 --> T5.3
    T5.2 --> T6.1
    T5.3 --> T6.1
    T6.1 --> T6.2 --> T6.3

    style T0.1 fill:#E8F5E9
    style T0.2 fill:#E8F5E9
    style T0.3 fill:#E8F5E9
    style T0.4 fill:#E8F5E9
```

---

## M0: 프로젝트 셋업

### [ ] Phase 0, T0.1: 프로젝트 디렉토리 구조 생성

**담당**: frontend-specialist

**작업 내용**:
- 프로젝트 루트 디렉토리 구조 생성
- package.json 생성 (Vite 개발 서버용)
- .gitignore 설정

**산출물**:
```
portfolio/
├── index.html
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── main.js
│   │   ├── data/
│   │   │   └── data.js
│   │   ├── animations/
│   │   │   └── gsap-animations.js
│   │   └── utils/
│   │       └── helpers.js
│   └── images/
│       ├── projects/
│       ├── profile/
│       └── icons/
├── package.json
├── .gitignore
└── README.md
```

**완료 조건**:
- [ ] 모든 디렉토리 생성됨
- [ ] package.json에 Vite dev 스크립트 설정
- [ ] .gitignore에 node_modules, dist 제외 설정

---

### [ ] Phase 0, T0.2: CSS 변수 및 리셋 설정

**담당**: frontend-specialist

**작업 내용**:
- CSS Custom Properties (변수) 정의
- CSS 리셋/노멀라이즈 적용
- 기본 유틸리티 클래스 정의

**산출물**:
- `assets/css/_variables.css`
- `assets/css/_reset.css`
- `assets/css/_utilities.css`

**CSS 변수 (05-design-system.md 기반)**:
```css
:root {
  /* Colors - Light Theme */
  --color-bg-primary: #FAFAFA;
  --color-bg-secondary: #FFFFFF;
  --color-text-primary: #1A1A1A;
  --color-text-secondary: #666666;
  --color-accent: #2563EB;
  --color-accent-hover: #1D4ED8;

  /* Typography */
  --font-family: 'Pretendard', -apple-system, sans-serif;
  --font-size-base: 16px;
  --font-weight-regular: 400;
  --font-weight-medium: 500;
  --font-weight-bold: 700;

  /* Spacing (8px 시스템) */
  --spacing-xs: 4px;
  --spacing-sm: 8px;
  --spacing-md: 16px;
  --spacing-lg: 24px;
  --spacing-xl: 32px;
  --spacing-2xl: 48px;
  --spacing-3xl: 64px;

  /* Breakpoints */
  --bp-mobile: 768px;
  --bp-tablet: 1024px;

  /* Animation */
  --ease-smooth: cubic-bezier(0.4, 0, 0.2, 1);
  --duration-fast: 0.2s;
  --duration-normal: 0.3s;
  --duration-slow: 0.5s;
}
```

**완료 조건**:
- [ ] CSS 변수 파일 생성됨
- [ ] 리셋 CSS 적용됨
- [ ] style.css에서 import 확인

---

### [ ] Phase 0, T0.3: 데이터 파일 구조 생성

**담당**: frontend-specialist

**작업 내용**:
- portfolioData 객체 구조 생성
- 04-database-design.md 기반 스키마 적용
- 샘플 데이터 작성

**산출물**:
- `assets/js/data/data.js`

**데이터 구조**:
```javascript
const portfolioData = {
  meta: { siteName, description, url, ogImage, author, email, github, linkedin },
  hero: { greeting, name, title, subtitle, description, cta },
  about: { title, profileImage, introduction[], highlights[], resume },
  skills: { title, categories[] },
  projects: { title, description, items[] },
  contact: { title, description, cta, email, socials[], footer }
};
```

**완료 조건**:
- [ ] data.js 파일 생성됨
- [ ] 모든 섹션 데이터 구조 정의됨
- [ ] export default 설정됨

---

### [ ] Phase 0, T0.4: GSAP 및 ScrollTrigger 설정

**담당**: frontend-specialist

**작업 내용**:
- GSAP 라이브러리 CDN 또는 npm 설치
- ScrollTrigger 플러그인 등록
- 기본 애니메이션 유틸리티 함수 작성
- prefers-reduced-motion 대응

**산출물**:
- `assets/js/animations/gsap-animations.js`
- `assets/js/utils/helpers.js`

**기본 코드**:
```javascript
// gsap-animations.js
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// 모션 감소 설정 확인
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// 기본 페이드인 애니메이션
export function fadeInUp(element, options = {}) {
  if (prefersReducedMotion) return;

  return gsap.from(element, {
    y: 50,
    opacity: 0,
    duration: 0.8,
    ease: 'power2.out',
    ...options
  });
}
```

**완료 조건**:
- [ ] GSAP 라이브러리 설치/연결됨
- [ ] ScrollTrigger 등록됨
- [ ] 접근성 옵션 (prefers-reduced-motion) 적용됨
- [ ] 기본 애니메이션 함수 작성됨

---

## M1: 기본 구조 & 레이아웃

### [ ] Phase 1, T1.1: HTML 시맨틱 구조 작성 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
# Worktree 생성
git worktree add ../portfolio-phase1-html -b phase/1-html-structure
cd ../portfolio-phase1-html
```

**TDD 사이클**:

1. **RED**: HTML 구조 검증 테스트 작성
   ```bash
   # 테스트 파일: tests/structure.test.js
   # HTML 시맨틱 요소 존재 여부 검증
   npm run test -- tests/structure.test.js  # Expected: FAILED
   ```

2. **GREEN**: HTML 구조 구현
   ```bash
   # 구현 파일: index.html
   npm run test -- tests/structure.test.js  # Expected: PASSED
   ```

3. **REFACTOR**: 시맨틱 태그 최적화

**HTML 구조**:
```html
<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <!-- SEO Meta Tags -->
</head>
<body>
  <main>
    <section id="hero" class="section section--hero">...</section>
    <section id="about" class="section section--about">...</section>
    <section id="skills" class="section section--skills">...</section>
    <section id="projects" class="section section--projects">...</section>
    <section id="contact" class="section section--contact">...</section>
  </main>
  <footer>...</footer>
</body>
</html>
```

**산출물**:
- `index.html`
- `tests/structure.test.js`

**인수 조건**:
- [ ] 테스트 먼저 작성됨 (RED 확인)
- [ ] 모든 섹션 시맨틱 태그 사용
- [ ] SEO 메타 태그 포함
- [ ] 접근성 기본 설정 (lang, alt 등)

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: HTML 시맨틱 구조 작성

- 5개 섹션 시맨틱 마크업 완료
- SEO 메타 태그 추가
- 접근성 기본 설정 적용

태스크: Phase 1, T1.1
EOF
)"
git checkout main && git merge phase/1-html-structure --no-ff -m "병합: Phase 1 - HTML 구조"
git worktree remove ../portfolio-phase1-html && git branch -d phase/1-html-structure
```

---

### [ ] Phase 1, T1.2: 반응형 레이아웃 시스템 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase1-layout -b phase/1-responsive-layout
cd ../portfolio-phase1-layout
```

**TDD 사이클**:

1. **RED**: 반응형 레이아웃 테스트 작성
   ```bash
   # 테스트 파일: tests/responsive.test.js
   # 브레이크포인트별 레이아웃 검증
   npm run test -- tests/responsive.test.js  # Expected: FAILED
   ```

2. **GREEN**: CSS 레이아웃 구현
   ```bash
   # 구현 파일: assets/css/_layout.css
   npm run test -- tests/responsive.test.js  # Expected: PASSED
   ```

**반응형 브레이크포인트**:
```css
/* Mobile First */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 var(--spacing-md);
}

/* Tablet */
@media (min-width: 768px) {
  .container { padding: 0 var(--spacing-lg); }
}

/* Desktop */
@media (min-width: 1024px) {
  .container { padding: 0 var(--spacing-xl); }
}
```

**산출물**:
- `assets/css/_layout.css`
- `tests/responsive.test.js`

**인수 조건**:
- [ ] Mobile First 방식 적용
- [ ] 3단계 브레이크포인트 (Mobile/Tablet/Desktop)
- [ ] 섹션 간 일관된 간격

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 반응형 레이아웃 시스템 구현

- Mobile First 접근 방식
- 3단계 브레이크포인트 적용
- 컨테이너 및 섹션 레이아웃

태스크: Phase 1, T1.2
EOF
)"
git checkout main && git merge phase/1-responsive-layout --no-ff -m "병합: Phase 1 - 반응형 레이아웃"
git worktree remove ../portfolio-phase1-layout && git branch -d phase/1-responsive-layout
```

---

### [ ] Phase 1, T1.3: 타이포그래피 시스템 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase1-typography -b phase/1-typography
cd ../portfolio-phase1-typography
```

**TDD 사이클**:

1. **RED**: 타이포그래피 스타일 테스트
   ```bash
   # 테스트 파일: tests/typography.test.js
   npm run test -- tests/typography.test.js  # Expected: FAILED
   ```

2. **GREEN**: 타이포그래피 CSS 구현
   ```bash
   # 구현 파일: assets/css/_typography.css
   npm run test -- tests/typography.test.js  # Expected: PASSED
   ```

**타이포그래피 스케일**:
```css
/* Headings */
.text-hero { font-size: clamp(2.5rem, 8vw, 4.5rem); font-weight: 700; }
.text-h1 { font-size: clamp(2rem, 5vw, 3rem); font-weight: 700; }
.text-h2 { font-size: clamp(1.5rem, 4vw, 2rem); font-weight: 600; }
.text-h3 { font-size: clamp(1.25rem, 3vw, 1.5rem); font-weight: 600; }

/* Body */
.text-body { font-size: 1rem; line-height: 1.6; }
.text-small { font-size: 0.875rem; line-height: 1.5; }
```

**산출물**:
- `assets/css/_typography.css`
- `tests/typography.test.js`

**인수 조건**:
- [ ] Pretendard 폰트 연결
- [ ] clamp()로 반응형 폰트 크기
- [ ] 일관된 line-height 시스템

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 타이포그래피 시스템 구현

- Pretendard 웹폰트 연결
- 반응형 폰트 크기 (clamp)
- 제목/본문 스타일 정의

태스크: Phase 1, T1.3
EOF
)"
git checkout main && git merge phase/1-typography --no-ff -m "병합: Phase 1 - 타이포그래피"
git worktree remove ../portfolio-phase1-typography && git branch -d phase/1-typography
```

---

## M2: 히어로 섹션 + 애니메이션

### [ ] Phase 2, T2.1: 히어로 섹션 스타일링 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase2-hero-style -b phase/2-hero-style
cd ../portfolio-phase2-hero-style
```

**TDD 사이클**:

1. **RED**: 히어로 섹션 스타일 테스트
   ```bash
   # 테스트 파일: tests/hero.test.js
   npm run test -- tests/hero.test.js  # Expected: FAILED
   ```

2. **GREEN**: 히어로 CSS 구현
   ```bash
   # 구현 파일: assets/css/sections/_hero.css
   npm run test -- tests/hero.test.js  # Expected: PASSED
   ```

**히어로 레이아웃**:
```css
.section--hero {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  position: relative;
}

.hero__title {
  /* 메인 타이틀 스타일 */
}

.hero__subtitle {
  /* 서브 타이틀 스타일 */
}

.hero__cta {
  /* CTA 버튼 스타일 */
}
```

**산출물**:
- `assets/css/sections/_hero.css`
- `tests/hero.test.js`

**인수 조건**:
- [ ] 풀스크린 레이아웃 (100vh)
- [ ] 중앙 정렬 텍스트
- [ ] 반응형 대응

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 히어로 섹션 스타일링

- 풀스크린 레이아웃 구현
- 타이틀/서브타이틀 스타일
- CTA 버튼 스타일

태스크: Phase 2, T2.1
EOF
)"
git checkout main && git merge phase/2-hero-style --no-ff -m "병합: Phase 2 - 히어로 스타일"
git worktree remove ../portfolio-phase2-hero-style && git branch -d phase/2-hero-style
```

---

### [ ] Phase 2, T2.2: 히어로 텍스트 애니메이션 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase2-hero-anim -b phase/2-hero-animation
cd ../portfolio-phase2-hero-anim
```

**TDD 사이클**:

1. **RED**: 애니메이션 테스트 작성
   ```bash
   # 테스트 파일: tests/hero-animation.test.js
   npm run test -- tests/hero-animation.test.js  # Expected: FAILED
   ```

2. **GREEN**: GSAP 애니메이션 구현
   ```bash
   # 구현 파일: assets/js/animations/hero-animations.js
   npm run test -- tests/hero-animation.test.js  # Expected: PASSED
   ```

**애니메이션 코드**:
```javascript
// hero-animations.js
export function initHeroAnimations() {
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  // 텍스트 등장 애니메이션
  tl.from('.hero__greeting', { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero__name', { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
    .from('.hero__title', { y: 30, opacity: 0, duration: 0.6 }, '-=0.3')
    .from('.hero__subtitle', { y: 20, opacity: 0, duration: 0.5 }, '-=0.2')
    .from('.hero__cta', { y: 20, opacity: 0, duration: 0.5 }, '-=0.2');

  return tl;
}
```

**산출물**:
- `assets/js/animations/hero-animations.js`
- `tests/hero-animation.test.js`

**인수 조건**:
- [ ] 페이지 로드 시 자연스러운 등장
- [ ] 스태거 효과로 순차 등장
- [ ] prefers-reduced-motion 대응

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 히어로 텍스트 애니메이션

- GSAP 타임라인 애니메이션
- 순차적 텍스트 등장 효과
- 접근성 옵션 대응

태스크: Phase 2, T2.2
EOF
)"
git checkout main && git merge phase/2-hero-animation --no-ff -m "병합: Phase 2 - 히어로 애니메이션"
git worktree remove ../portfolio-phase2-hero-anim && git branch -d phase/2-hero-animation
```

---

### [ ] Phase 2, T2.3: 스크롤 다운 인디케이터 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase2-scroll-indicator -b phase/2-scroll-indicator
cd ../portfolio-phase2-scroll-indicator
```

**TDD 사이클**:

1. **RED**: 스크롤 인디케이터 테스트
   ```bash
   npm run test -- tests/scroll-indicator.test.js  # Expected: FAILED
   ```

2. **GREEN**: 인디케이터 구현
   ```bash
   npm run test -- tests/scroll-indicator.test.js  # Expected: PASSED
   ```

**구현 내용**:
```css
.scroll-indicator {
  position: absolute;
  bottom: 32px;
  left: 50%;
  transform: translateX(-50%);
  animation: bounce 2s infinite;
}

@keyframes bounce {
  0%, 20%, 50%, 80%, 100% { transform: translateX(-50%) translateY(0); }
  40% { transform: translateX(-50%) translateY(-10px); }
  60% { transform: translateX(-50%) translateY(-5px); }
}
```

**산출물**:
- `assets/css/components/_scroll-indicator.css`
- `assets/js/components/scroll-indicator.js`
- `tests/scroll-indicator.test.js`

**인수 조건**:
- [ ] 바운스 애니메이션 적용
- [ ] 스크롤 시 페이드아웃
- [ ] 모바일에서도 동작

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 스크롤 다운 인디케이터

- 바운스 애니메이션
- 스크롤 시 페이드아웃 처리
- 반응형 대응

태스크: Phase 2, T2.3
EOF
)"
git checkout main && git merge phase/2-scroll-indicator --no-ff -m "병합: Phase 2 - 스크롤 인디케이터"
git worktree remove ../portfolio-phase2-scroll-indicator && git branch -d phase/2-scroll-indicator
```

---

## M3: About 섹션

### [ ] Phase 3, T3.1: About 섹션 레이아웃 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase3-about-layout -b phase/3-about-layout
cd ../portfolio-phase3-about-layout
```

**TDD 사이클**:

1. **RED**: About 레이아웃 테스트
   ```bash
   npm run test -- tests/about.test.js  # Expected: FAILED
   ```

2. **GREEN**: About CSS 구현
   ```bash
   npm run test -- tests/about.test.js  # Expected: PASSED
   ```

**레이아웃 구조**:
```html
<section id="about" class="section section--about">
  <div class="container">
    <h2 class="section__title">About Me</h2>
    <div class="about__content">
      <div class="about__image"><!-- 프로필 이미지 --></div>
      <div class="about__text">
        <p class="about__intro"><!-- 소개 텍스트 --></p>
        <div class="about__highlights"><!-- 강점 키워드 --></div>
      </div>
    </div>
  </div>
</section>
```

**산출물**:
- `assets/css/sections/_about.css`
- `tests/about.test.js`

**인수 조건**:
- [ ] 이미지 + 텍스트 2컬럼 레이아웃
- [ ] 모바일에서 1컬럼으로 전환
- [ ] 강점 키워드 그리드

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: About 섹션 레이아웃

- 2컬럼 레이아웃 구현
- 반응형 1컬럼 전환
- 강점 키워드 그리드

태스크: Phase 3, T3.1
EOF
)"
git checkout main && git merge phase/3-about-layout --no-ff -m "병합: Phase 3 - About 레이아웃"
git worktree remove ../portfolio-phase3-about-layout && git branch -d phase/3-about-layout
```

---

### [ ] Phase 3, T3.2: About 스크롤 애니메이션 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase3-about-anim -b phase/3-about-animation
cd ../portfolio-phase3-about-anim
```

**TDD 사이클**:

1. **RED**: 애니메이션 테스트
   ```bash
   npm run test -- tests/about-animation.test.js  # Expected: FAILED
   ```

2. **GREEN**: GSAP ScrollTrigger 구현
   ```bash
   npm run test -- tests/about-animation.test.js  # Expected: PASSED
   ```

**애니메이션 코드**:
```javascript
export function initAboutAnimations() {
  gsap.from('.about__image', {
    scrollTrigger: {
      trigger: '.section--about',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    x: -50,
    opacity: 0,
    duration: 0.8
  });

  gsap.from('.about__text', {
    scrollTrigger: {
      trigger: '.section--about',
      start: 'top 80%',
      toggleActions: 'play none none reverse'
    },
    x: 50,
    opacity: 0,
    duration: 0.8,
    delay: 0.2
  });

  gsap.from('.about__highlight', {
    scrollTrigger: {
      trigger: '.about__highlights',
      start: 'top 85%'
    },
    y: 30,
    opacity: 0,
    stagger: 0.15,
    duration: 0.5
  });
}
```

**산출물**:
- `assets/js/animations/about-animations.js`
- `tests/about-animation.test.js`

**인수 조건**:
- [ ] ScrollTrigger로 진입 시 애니메이션
- [ ] 이미지/텍스트 양쪽에서 슬라이드
- [ ] 키워드 스태거 효과

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: About 스크롤 애니메이션

- ScrollTrigger 연동
- 좌우 슬라이드 효과
- 키워드 스태거 애니메이션

태스크: Phase 3, T3.2
EOF
)"
git checkout main && git merge phase/3-about-animation --no-ff -m "병합: Phase 3 - About 애니메이션"
git worktree remove ../portfolio-phase3-about-anim && git branch -d phase/3-about-animation
```

---

## M4: Skills 섹션

### [ ] Phase 4, T4.1: Skills 카드 및 프로그레스 바 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase4-skills-ui -b phase/4-skills-ui
cd ../portfolio-phase4-skills-ui
```

**TDD 사이클**:

1. **RED**: Skills UI 테스트
   ```bash
   npm run test -- tests/skills.test.js  # Expected: FAILED
   ```

2. **GREEN**: Skills 컴포넌트 구현
   ```bash
   npm run test -- tests/skills.test.js  # Expected: PASSED
   ```

**레이아웃**:
```html
<section id="skills" class="section section--skills">
  <div class="container">
    <h2 class="section__title">Skills</h2>
    <div class="skills__grid">
      <div class="skill-category">
        <h3 class="skill-category__title">마크업 & 스타일</h3>
        <div class="skill-category__items">
          <div class="skill-item">
            <span class="skill-item__name">HTML5</span>
            <div class="skill-item__bar">
              <div class="skill-item__progress" data-level="90"></div>
            </div>
          </div>
          <!-- 추가 스킬 아이템 -->
        </div>
      </div>
    </div>
  </div>
</section>
```

**산출물**:
- `assets/css/sections/_skills.css`
- `assets/css/components/_skill-bar.css`
- `tests/skills.test.js`

**인수 조건**:
- [ ] 카테고리별 그룹핑
- [ ] 프로그레스 바 스타일
- [ ] 반응형 그리드

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: Skills 카드 및 프로그레스 바

- 카테고리별 그룹핑 UI
- 프로그레스 바 컴포넌트
- 반응형 그리드 레이아웃

태스크: Phase 4, T4.1
EOF
)"
git checkout main && git merge phase/4-skills-ui --no-ff -m "병합: Phase 4 - Skills UI"
git worktree remove ../portfolio-phase4-skills-ui && git branch -d phase/4-skills-ui
```

---

### [ ] Phase 4, T4.2: Skills 프로그레스 애니메이션 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase4-skills-anim -b phase/4-skills-animation
cd ../portfolio-phase4-skills-anim
```

**TDD 사이클**:

1. **RED**: 프로그레스 애니메이션 테스트
   ```bash
   npm run test -- tests/skills-animation.test.js  # Expected: FAILED
   ```

2. **GREEN**: GSAP 애니메이션 구현
   ```bash
   npm run test -- tests/skills-animation.test.js  # Expected: PASSED
   ```

**애니메이션 코드**:
```javascript
export function initSkillsAnimations() {
  // 스킬 카테고리 등장
  gsap.from('.skill-category', {
    scrollTrigger: {
      trigger: '.section--skills',
      start: 'top 75%'
    },
    y: 40,
    opacity: 0,
    stagger: 0.2,
    duration: 0.6
  });

  // 프로그레스 바 채우기
  document.querySelectorAll('.skill-item__progress').forEach(bar => {
    const level = bar.dataset.level;

    gsap.to(bar, {
      scrollTrigger: {
        trigger: bar,
        start: 'top 90%'
      },
      width: `${level}%`,
      duration: 1,
      ease: 'power2.out'
    });
  });
}
```

**산출물**:
- `assets/js/animations/skills-animations.js`
- `tests/skills-animation.test.js`

**인수 조건**:
- [ ] 카테고리 순차 등장
- [ ] 프로그레스 바 채우기 애니메이션
- [ ] 스크롤 시 트리거

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: Skills 프로그레스 애니메이션

- 카테고리 순차 등장 효과
- 프로그레스 바 채우기 애니메이션
- ScrollTrigger 연동

태스크: Phase 4, T4.2
EOF
)"
git checkout main && git merge phase/4-skills-animation --no-ff -m "병합: Phase 4 - Skills 애니메이션"
git worktree remove ../portfolio-phase4-skills-anim && git branch -d phase/4-skills-animation
```

---

## M5: Projects 섹션

### [ ] Phase 5, T5.1: 프로젝트 카드 컴포넌트 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase5-project-cards -b phase/5-project-cards
cd ../portfolio-phase5-project-cards
```

**TDD 사이클**:

1. **RED**: 프로젝트 카드 테스트
   ```bash
   npm run test -- tests/project-card.test.js  # Expected: FAILED
   ```

2. **GREEN**: 카드 컴포넌트 구현
   ```bash
   npm run test -- tests/project-card.test.js  # Expected: PASSED
   ```

**카드 구조**:
```html
<article class="project-card" data-project-id="1">
  <div class="project-card__image">
    <img src="/images/projects/project-1-thumb.webp" alt="프로젝트명" loading="lazy">
  </div>
  <div class="project-card__content">
    <h3 class="project-card__title">프로젝트명</h3>
    <p class="project-card__summary">프로젝트 요약</p>
    <div class="project-card__tags">
      <span class="tag">HTML5</span>
      <span class="tag">SCSS</span>
      <span class="tag">GSAP</span>
    </div>
  </div>
</article>
```

**산출물**:
- `assets/css/components/_project-card.css`
- `assets/js/components/project-card.js`
- `tests/project-card.test.js`

**인수 조건**:
- [ ] 호버 효과 (확대 + 그림자)
- [ ] 이미지 lazy loading
- [ ] 기술 태그 표시

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 프로젝트 카드 컴포넌트

- 카드 레이아웃 구현
- 호버 인터랙션 효과
- 이미지 lazy loading

태스크: Phase 5, T5.1
EOF
)"
git checkout main && git merge phase/5-project-cards --no-ff -m "병합: Phase 5 - 프로젝트 카드"
git worktree remove ../portfolio-phase5-project-cards && git branch -d phase/5-project-cards
```

---

### [ ] Phase 5, T5.2: 프로젝트 상세 모달 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase5-project-modal -b phase/5-project-modal
cd ../portfolio-phase5-project-modal
```

**의존성**: T5.1 (프로젝트 카드) - **Mock 사용으로 독립 개발 가능**

**Mock 설정**:
```javascript
// mocks/projectMock.js
export const mockProject = {
  id: 1,
  title: "테스트 프로젝트",
  images: ["/images/test.jpg"],
  description: ["설명"],
  role: "퍼블리싱",
  tech: ["HTML", "CSS"],
  links: { live: null, github: null }
};
```

**TDD 사이클**:

1. **RED**: 모달 테스트
   ```bash
   npm run test -- tests/project-modal.test.js  # Expected: FAILED
   ```

2. **GREEN**: 모달 구현
   ```bash
   npm run test -- tests/project-modal.test.js  # Expected: PASSED
   ```

**모달 구조**:
```html
<div class="modal" id="projectModal" aria-hidden="true">
  <div class="modal__overlay"></div>
  <div class="modal__content" role="dialog" aria-modal="true">
    <button class="modal__close" aria-label="닫기">&times;</button>
    <div class="modal__body">
      <div class="modal__images"><!-- 슬라이더 --></div>
      <div class="modal__info">
        <h2 class="modal__title"></h2>
        <p class="modal__description"></p>
        <div class="modal__meta">
          <span class="modal__role"></span>
          <span class="modal__duration"></span>
        </div>
        <div class="modal__links"><!-- 라이브/깃헙 링크 --></div>
      </div>
    </div>
  </div>
</div>
```

**산출물**:
- `assets/css/components/_modal.css`
- `assets/js/components/modal.js`
- `tests/project-modal.test.js`

**인수 조건**:
- [ ] 오버레이 클릭 시 닫기
- [ ] ESC 키로 닫기
- [ ] 포커스 트랩 (접근성)
- [ ] 스크롤 잠금

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: 프로젝트 상세 모달

- 모달 오픈/클로즈 로직
- 접근성 (포커스 트랩, ESC 닫기)
- 스크롤 잠금 처리

태스크: Phase 5, T5.2
EOF
)"
git checkout main && git merge phase/5-project-modal --no-ff -m "병합: Phase 5 - 프로젝트 모달"
git worktree remove ../portfolio-phase5-project-modal && git branch -d phase/5-project-modal
```

---

### [ ] Phase 5, T5.3: Projects 스크롤 애니메이션 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase5-projects-anim -b phase/5-projects-animation
cd ../portfolio-phase5-projects-anim
```

**TDD 사이클**:

1. **RED**: 애니메이션 테스트
   ```bash
   npm run test -- tests/projects-animation.test.js  # Expected: FAILED
   ```

2. **GREEN**: GSAP 애니메이션 구현
   ```bash
   npm run test -- tests/projects-animation.test.js  # Expected: PASSED
   ```

**애니메이션 코드**:
```javascript
export function initProjectsAnimations() {
  // 프로젝트 카드 스태거 등장
  gsap.from('.project-card', {
    scrollTrigger: {
      trigger: '.section--projects',
      start: 'top 70%'
    },
    y: 60,
    opacity: 0,
    stagger: {
      each: 0.15,
      from: 'start'
    },
    duration: 0.7,
    ease: 'power2.out'
  });
}
```

**산출물**:
- `assets/js/animations/projects-animations.js`
- `tests/projects-animation.test.js`

**인수 조건**:
- [ ] 카드 순차 등장 애니메이션
- [ ] 호버 시 미세한 스케일 효과
- [ ] ScrollTrigger 최적화

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: Projects 스크롤 애니메이션

- 카드 스태거 등장 효과
- 호버 인터랙션
- ScrollTrigger 최적화

태스크: Phase 5, T5.3
EOF
)"
git checkout main && git merge phase/5-projects-animation --no-ff -m "병합: Phase 5 - Projects 애니메이션"
git worktree remove ../portfolio-phase5-projects-anim && git branch -d phase/5-projects-animation
```

---

## M6: Contact 섹션 & 마무리

### [ ] Phase 6, T6.1: Contact 섹션 구현 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase6-contact -b phase/6-contact
cd ../portfolio-phase6-contact
```

**TDD 사이클**:

1. **RED**: Contact 섹션 테스트
   ```bash
   npm run test -- tests/contact.test.js  # Expected: FAILED
   ```

2. **GREEN**: Contact 섹션 구현
   ```bash
   npm run test -- tests/contact.test.js  # Expected: PASSED
   ```

**레이아웃**:
```html
<section id="contact" class="section section--contact">
  <div class="container">
    <h2 class="section__title">Contact</h2>
    <p class="contact__description">함께 일하고 싶으시다면 연락주세요!</p>
    <a href="mailto:email@example.com" class="contact__cta btn btn--primary">
      이메일 보내기
    </a>
    <div class="contact__socials">
      <a href="#" class="social-link" aria-label="GitHub">
        <svg><!-- GitHub 아이콘 --></svg>
      </a>
      <a href="#" class="social-link" aria-label="LinkedIn">
        <svg><!-- LinkedIn 아이콘 --></svg>
      </a>
    </div>
  </div>
</section>

<footer class="footer">
  <p class="footer__copyright">© 2025 홍길동. All rights reserved.</p>
  <p class="footer__built">Built with Vanilla JS & GSAP</p>
</footer>
```

**산출물**:
- `assets/css/sections/_contact.css`
- `assets/css/_footer.css`
- `tests/contact.test.js`

**인수 조건**:
- [ ] mailto 링크 동작
- [ ] 소셜 아이콘 호버 효과
- [ ] Footer 저작권 표시

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
기능: Contact 섹션 및 Footer

- Contact 레이아웃 구현
- mailto 링크 설정
- 소셜 링크 및 Footer

태스크: Phase 6, T6.1
EOF
)"
git checkout main && git merge phase/6-contact --no-ff -m "병합: Phase 6 - Contact"
git worktree remove ../portfolio-phase6-contact && git branch -d phase/6-contact
```

---

### [ ] Phase 6, T6.2: 성능 최적화 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase6-performance -b phase/6-performance
cd ../portfolio-phase6-performance
```

**TDD 사이클**:

1. **RED**: Lighthouse 점수 테스트 (목표: 80점 이상)
   ```bash
   npm run lighthouse -- --only-categories=performance  # Expected: < 80
   ```

2. **GREEN**: 최적화 적용
   ```bash
   npm run lighthouse -- --only-categories=performance  # Expected: >= 80
   ```

**최적화 작업**:
- 이미지 WebP 변환 및 압축
- CSS/JS 번들링 및 압축
- Critical CSS 인라인
- 폰트 preload
- lazy loading 확인

**산출물**:
- 최적화된 이미지 파일
- 번들링 설정 (vite.config.js)
- `tests/performance.test.js`

**인수 조건**:
- [ ] Lighthouse Performance >= 80
- [ ] FCP < 3초
- [ ] 이미지 WebP 포맷

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
최적화: 성능 개선

- 이미지 WebP 변환
- CSS/JS 번들링
- Critical CSS 인라인
- Lighthouse 80+ 달성

태스크: Phase 6, T6.2
EOF
)"
git checkout main && git merge phase/6-performance --no-ff -m "병합: Phase 6 - 성능 최적화"
git worktree remove ../portfolio-phase6-performance && git branch -d phase/6-performance
```

---

### [ ] Phase 6, T6.3: 배포 및 최종 점검 RED→GREEN

**담당**: frontend-specialist

**Git Worktree 설정**:
```bash
git worktree add ../portfolio-phase6-deploy -b phase/6-deploy
cd ../portfolio-phase6-deploy
```

**TDD 사이클**:

1. **RED**: 배포 환경 체크리스트 테스트
   ```bash
   npm run test:deploy  # Expected: FAILED
   ```

2. **GREEN**: 배포 설정 완료
   ```bash
   npm run test:deploy  # Expected: PASSED
   ```

**배포 체크리스트**:
- [ ] favicon 설정
- [ ] OG 이미지 준비 (1200x630px)
- [ ] 404 페이지 생성
- [ ] robots.txt 추가
- [ ] sitemap.xml 생성 (선택)

**배포 명령어**:
```bash
# Vercel CLI 배포
vercel

# 프로덕션 배포
vercel --prod
```

**산출물**:
- `public/favicon.ico`
- `public/og-image.png`
- `public/404.html`
- `public/robots.txt`
- `vercel.json` (설정)

**인수 조건**:
- [ ] 배포 성공
- [ ] 모든 링크 정상 동작
- [ ] OG 이미지 표시 확인
- [ ] 모바일 테스트 완료

**완료 시 자동 실행**:
```bash
git add -A && git commit -m "$(cat <<'EOF'
배포: Vercel 프로덕션 배포

- favicon 및 OG 이미지 설정
- 404 페이지 추가
- robots.txt 설정
- 최종 배포 완료

태스크: Phase 6, T6.3
EOF
)"
git checkout main && git merge phase/6-deploy --no-ff -m "병합: Phase 6 - 배포"
git worktree remove ../portfolio-phase6-deploy && git branch -d phase/6-deploy
```

---

## 최종 체크리스트

### 기능 완료
- [ ] 히어로 섹션 + 애니메이션
- [ ] About 섹션 + 애니메이션
- [ ] Skills 섹션 + 프로그레스 바
- [ ] Projects 섹션 + 모달
- [ ] Contact 섹션 + Footer

### 비기능 요구사항
- [ ] 모바일 반응형 지원
- [ ] 초기 로딩 3초 이내
- [ ] Lighthouse Performance >= 80
- [ ] 접근성 기본 준수

### 배포
- [ ] Vercel 프로덕션 배포 완료
- [ ] 커스텀 도메인 연결 (선택)

---

## Decision Log

| # | 결정 | 이유 | 날짜 |
|---|------|------|------|
| D1 | Phase 0은 Git Worktree 미사용 | 프로젝트 셋업은 main에서 직접 작업 | - |
| D2 | 각 섹션별 애니메이션 분리 | 병렬 개발 가능, 유지보수 용이 | - |
| D3 | 모달은 Mock으로 독립 개발 | 카드 완성 전에도 모달 개발 가능 | - |
| D4 | 성능 최적화 Phase 6에 배치 | 기능 완성 후 일괄 최적화 | - |
