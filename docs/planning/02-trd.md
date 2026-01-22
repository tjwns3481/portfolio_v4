# TRD (기술 요구사항 정의서)

> 인터랙티브 포트폴리오 - 정적 웹사이트 기술 문서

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
| 10 | 다음 단계 | 개발 환경 세팅 및 기본 구조 잡기 |

---

## 1. 시스템 아키텍처

### 1.1 고수준 아키텍처

```
┌─────────────────────────────────────────────────────────────┐
│                     Static Website                          │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│   ┌─────────────┐     ┌─────────────┐     ┌─────────────┐  │
│   │   HTML      │     │   CSS       │     │ Vanilla JS  │  │
│   │  (구조)     │────▶│  (스타일)   │────▶│  (인터랙션) │  │
│   └─────────────┘     └─────────────┘     └─────────────┘  │
│          │                   │                   │          │
│          └───────────────────┼───────────────────┘          │
│                              │                              │
│                    ┌─────────▼─────────┐                    │
│                    │       GSAP        │                    │
│                    │  (애니메이션)     │                    │
│                    └───────────────────┘                    │
│                                                             │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    ┌─────────────────┐
                    │   Static Host   │
                    │ (Vercel/Netlify)│
                    └─────────────────┘
```

### 1.2 컴포넌트 설명

| 컴포넌트 | 역할 | 왜 이 선택? |
|----------|------|-------------|
| HTML | 시맨틱 구조 정의 | SEO, 접근성 |
| CSS | 스타일링 | SCSS로 모듈화 가능 |
| Vanilla JS | 인터랙션 로직 | JS 기본기 어필, 의존성 최소화 |
| GSAP | 애니메이션 | 가장 강력한 애니메이션 라이브러리 |

---

## 2. 기술 스택

### 2.1 프론트엔드 (전체)

| 항목 | 선택 | 이유 | 비고 |
|------|------|------|------|
| 언어 | HTML5 + CSS3 + JavaScript (ES6+) | 순수 기술 스택으로 기본기 어필 | - |
| CSS 전처리 | SCSS (선택) | 변수, 믹스인 등 생산성 향상 | 순수 CSS도 가능 |
| 애니메이션 | GSAP 3.x + ScrollTrigger | 스크롤 기반 애니메이션 최고 성능 | 무료 플러그인 |
| 빌드 도구 | Vite (선택) | 빠른 개발 서버, 번들링 | 없어도 됨 |
| 린터 | ESLint | 코드 품질 | - |
| 포매터 | Prettier | 코드 스타일 일관성 | - |

### 2.2 호스팅

| 항목 | 선택 | 이유 |
|------|------|------|
| 호스팅 | Vercel 또는 Netlify | 무료, 빠른 배포, CDN |
| 도메인 | 개인 도메인 (선택) | 전문성 어필 |

### 2.3 선택적 도구

| 항목 | 선택 | 이유 |
|------|------|------|
| 이미지 최적화 | Squoosh / ImageOptim | 로딩 속도 향상 |
| 아이콘 | Lucide / Feather Icons | 가벼운 SVG 아이콘 |
| 폰트 | Google Fonts (Pretendard 등) | 한글 최적화 |

---

## 3. 비기능 요구사항

### 3.1 성능

| 항목 | 요구사항 | 측정 방법 |
|------|----------|----------|
| 초기 로딩 | < 3초 (FCP) | Lighthouse |
| Lighthouse 점수 | > 80 (Performance) | Chrome DevTools |
| 번들 크기 | < 500KB (JS + CSS) | 빌드 결과 확인 |
| 이미지 | WebP 포맷, lazy loading | - |

### 3.2 반응형 브레이크포인트

| 브레이크포인트 | 크기 | 대상 기기 |
|----------------|------|----------|
| Mobile | < 768px | 스마트폰 |
| Tablet | 768px ~ 1024px | 태블릿 |
| Desktop | > 1024px | 데스크탑 |

### 3.3 브라우저 지원

| 브라우저 | 최소 버전 |
|----------|----------|
| Chrome | 90+ |
| Safari | 14+ |
| Firefox | 90+ |
| Edge | 90+ |
| IE | 지원 안 함 |

---

## 4. 디렉토리 구조

### 4.1 기본 구조

```
portfolio/
├── index.html              # 메인 HTML
├── assets/
│   ├── css/
│   │   ├── style.css       # 메인 스타일
│   │   ├── _variables.css  # CSS 변수
│   │   ├── _reset.css      # CSS 리셋
│   │   ├── _typography.css # 타이포그래피
│   │   ├── _layout.css     # 레이아웃
│   │   ├── _components.css # 컴포넌트
│   │   └── _animations.css # 애니메이션
│   ├── js/
│   │   ├── main.js         # 메인 진입점
│   │   ├── animations.js   # GSAP 애니메이션
│   │   ├── interactions.js # 인터렉션 로직
│   │   └── utils.js        # 유틸리티 함수
│   ├── images/
│   │   ├── projects/       # 프로젝트 스크린샷
│   │   ├── icons/          # 아이콘 SVG
│   │   └── profile/        # 프로필 이미지
│   └── fonts/              # 로컬 폰트 (선택)
├── docs/
│   └── planning/           # 기획 문서
├── .gitignore
├── package.json            # (Vite 사용 시)
└── README.md
```

### 4.2 SCSS 사용 시 구조 (선택)

```
assets/
└── scss/
    ├── style.scss          # 메인 진입점
    ├── abstracts/
    │   ├── _variables.scss
    │   └── _mixins.scss
    ├── base/
    │   ├── _reset.scss
    │   └── _typography.scss
    ├── layout/
    │   ├── _header.scss
    │   ├── _sections.scss
    │   └── _footer.scss
    ├── components/
    │   ├── _buttons.scss
    │   ├── _cards.scss
    │   └── _animations.scss
    └── pages/
        └── _home.scss
```

---

## 5. GSAP 애니메이션 설계

### 5.1 ScrollTrigger 기본 구조

```javascript
// 섹션별 스크롤 애니메이션
gsap.registerPlugin(ScrollTrigger);

// 섹션 진입 시 요소 등장
gsap.from('.section-element', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top 80%',
    end: 'bottom 20%',
    toggleActions: 'play none none reverse'
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2
});
```

### 5.2 주요 애니메이션 패턴

| 패턴 | 사용처 | 효과 |
|------|--------|------|
| Fade In + Slide Up | 섹션 진입 | 자연스러운 등장 |
| Stagger | 목록 아이템 | 순차적 등장 |
| Parallax | 배경 요소 | 깊이감 |
| Text Reveal | 타이틀 | 글자별 등장 |
| Scale | 카드 호버 | 강조 효과 |

### 5.3 성능 최적화

```javascript
// will-change 최적화
gsap.config({
  force3D: true,  // GPU 가속
  nullTargetWarn: false
});

// 부드러운 스크롤 (선택)
// Lenis 또는 LocomotiveScroll 사용 가능
```

---

## 6. 인터렉션 설계

### 6.1 마우스 기반 인터렉션

| 요소 | 인터렉션 | 구현 방식 |
|------|----------|----------|
| 프로젝트 카드 | 호버 시 확대 + 그림자 | CSS transform + box-shadow |
| 버튼 | 호버 시 배경 전환 | CSS transition |
| 커스텀 커서 (선택) | 마우스 따라다니는 커서 | JS mousemove 이벤트 |
| 마우스 팔로잉 (선택) | 요소가 마우스 따라 움직임 | GSAP quickTo |

### 6.2 터치 기반 인터렉션 (모바일)

| 요소 | 인터렉션 | 구현 방식 |
|------|----------|----------|
| 카드 | 탭 시 확장 | touch 이벤트 |
| 스크롤 | 부드러운 관성 | CSS scroll-behavior |

---

## 7. SEO 및 메타데이터

### 7.1 필수 메타 태그

```html
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="description" content="4년차 웹 퍼블리셔 포트폴리오 - HTML, CSS, JavaScript, 애니메이션 전문">
<meta name="keywords" content="웹 퍼블리셔, 프론트엔드, 포트폴리오, GSAP, 애니메이션">
<meta name="author" content="이름">

<!-- Open Graph -->
<meta property="og:title" content="포트폴리오 | 이름">
<meta property="og:description" content="4년차 웹 퍼블리셔 포트폴리오">
<meta property="og:image" content="og-image.png">
<meta property="og:url" content="https://your-domain.com">

<!-- Twitter -->
<meta name="twitter:card" content="summary_large_image">
```

### 7.2 구조화된 데이터 (선택)

```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "이름",
  "jobTitle": "웹 퍼블리셔",
  "url": "https://your-domain.com"
}
</script>
```

---

## 8. 접근성 (a11y)

### 8.1 필수 체크리스트

- [ ] 시맨틱 HTML 사용 (`<header>`, `<main>`, `<section>`, `<footer>`)
- [ ] 모든 이미지에 alt 속성
- [ ] 포커스 가능한 요소에 포커스 스타일
- [ ] 키보드로 전체 탐색 가능
- [ ] 색상 대비 4.5:1 이상
- [ ] 애니메이션 줄이기 옵션 (`prefers-reduced-motion`)

### 8.2 애니메이션 접근성

```javascript
// 사용자가 모션 줄이기를 선호하는 경우
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (prefersReducedMotion) {
  // 애니메이션 비활성화 또는 간소화
  gsap.globalTimeline.timeScale(0);
}
```

---

## 9. 배포 전략

### 9.1 Vercel 배포

```bash
# Vercel CLI 설치
npm i -g vercel

# 배포
vercel

# 프로덕션 배포
vercel --prod
```

### 9.2 도메인 연결 (선택)

1. Vercel 대시보드 → Domains
2. 커스텀 도메인 추가
3. DNS 설정 (CNAME 또는 A 레코드)

---

## 10. 개발 체크리스트

### 10.1 시작 전

- [ ] Node.js 설치 확인 (Vite 사용 시)
- [ ] GSAP 문서 숙지
- [ ] 레퍼런스 사이트 수집

### 10.2 개발 중

- [ ] 모바일 먼저 (Mobile First) 개발
- [ ] Lighthouse 점수 주기적 확인
- [ ] 크로스 브라우저 테스트

### 10.3 배포 전

- [ ] 이미지 최적화
- [ ] 코드 압축/번들링
- [ ] 404 페이지 추가
- [ ] favicon 설정
- [ ] OG 이미지 준비

---

## Decision Log

| # | 결정 | 이유 | 날짜 |
|---|------|------|------|
| T1 | Vanilla JS 사용 | JS 기본기 어필, 프레임워크 없이 가능함 증명 | - |
| T2 | GSAP + ScrollTrigger | 스크롤 애니메이션 최고 성능, 무료 사용 가능 | - |
| T3 | 정적 사이트 | 백엔드 불필요, 빠른 배포, 무료 호스팅 | - |
| T4 | Vercel/Netlify 호스팅 | 무료, 빠른 CDN, 자동 HTTPS | - |
| T5 | Vite 빌드 도구 (선택) | 빠른 개발 서버, HMR 지원 | - |
