# GSAP 애니메이션 사용 가이드

## 개요

GSAP 3.x와 ScrollTrigger 플러그인을 사용한 애니메이션 시스템입니다.

## 설치된 기능

- GSAP 3.12.0
- ScrollTrigger 플러그인
- prefers-reduced-motion 대응
- 8가지 유틸리티 함수

## 유틸리티 함수

### 1. fadeIn
기본 페이드인 애니메이션

```javascript
import { fadeIn } from './assets/js/animations/gsap-animations.js';

// 기본 사용
fadeIn('.hero-title');

// 옵션 사용
fadeIn('.hero-title', {
  duration: 1.2,
  delay: 0.5,
  ease: 'power2.out',
  onComplete: () => console.log('Animation complete')
});
```

### 2. fadeInUp
아래에서 위로 올라오며 페이드인

```javascript
import { fadeInUp } from './assets/js/animations/gsap-animations.js';

fadeInUp('.hero-subtitle', {
  distance: 80,  // 이동 거리 (px)
  duration: 1.0,
  delay: 0.3
});
```

### 3. fadeInLeft
왼쪽에서 오른쪽으로 이동하며 페이드인

```javascript
import { fadeInLeft } from './assets/js/animations/gsap-animations.js';

fadeInLeft('.sidebar-menu', {
  distance: 100,
  duration: 0.8
});
```

### 4. fadeInRight
오른쪽에서 왼쪽으로 이동하며 페이드인

```javascript
import { fadeInRight } from './assets/js/animations/gsap-animations.js';

fadeInRight('.content-panel', {
  distance: 100,
  duration: 0.8
});
```

### 5. staggerFadeIn
여러 요소를 순차적으로 페이드인

```javascript
import { staggerFadeIn } from './assets/js/animations/gsap-animations.js';

// 카드 목록을 순차적으로 표시
staggerFadeIn('.feature-card', {
  distance: 60,
  stagger: 0.2,  // 각 요소 간 딜레이 (초)
  duration: 0.8
});

// 리스트 아이템
staggerFadeIn('.project-item', {
  stagger: 0.15,
  delay: 0.5
});
```

### 6. scrollReveal
스크롤 시 요소가 나타나는 애니메이션

```javascript
import { scrollReveal } from './assets/js/animations/gsap-animations.js';

// 기본 사용 - 스크롤 시 아래에서 올라오며 나타남
scrollReveal('.section');

// 고급 옵션
scrollReveal('.about-section', {
  distance: 100,
  duration: 1.2,
  start: 'top 70%',      // 뷰포트 하단 70% 지점에서 시작
  end: 'bottom 20%',
  toggleActions: 'play none none reverse',  // 스크롤 방향에 따른 동작
  markers: false         // 디버깅용 마커 (개발 시만 true)
});
```

### 7. parallax
패럴랙스 스크롤 효과

```javascript
import { parallax } from './assets/js/animations/gsap-animations.js';

// 배경 이미지 패럴랙스
parallax('.hero-background', {
  distance: -150,  // 음수 = 위로 이동, 양수 = 아래로 이동
  scrub: true      // 스크롤과 동기화 (부드러운 효과)
});

// 더 빠른 패럴랙스
parallax('.parallax-layer', {
  distance: -200,
  scrub: 0.5  // 숫자를 주면 지연 효과 (초)
});
```

### 8. cleanupAnimations
모든 애니메이션 정리 (페이지 전환 시 사용)

```javascript
import { cleanupAnimations } from './assets/js/animations/gsap-animations.js';

// SPA 라우트 변경 시
router.beforeEach(() => {
  cleanupAnimations();
});
```

## 초기화

main.js에서 자동으로 초기화되며, 전역 객체로 접근 가능:

```javascript
// 전역 접근 (권장하지 않음)
window.animations.fadeIn('.element');

// 모듈 import 방식 (권장)
import { fadeIn, scrollReveal } from './assets/js/animations/gsap-animations.js';
```

## prefers-reduced-motion 대응

사용자가 시스템 설정에서 "움직임 줄이기"를 활성화한 경우:
- 모든 애니메이션이 자동으로 비활성화됩니다
- 요소는 즉시 최종 상태로 표시됩니다
- ScrollTrigger도 비활성화됩니다

```javascript
// macOS: 시스템 설정 > 손쉬운 사용 > 디스플레이 > 움직임 줄이기
// Windows: 설정 > 접근성 > 디스플레이 > 애니메이션 표시

// 자동으로 감지되며 별도 처리 불필요
```

## 실전 예제

### Hero Section 애니메이션

```javascript
import { fadeInUp, staggerFadeIn } from './assets/js/animations/gsap-animations.js';

document.addEventListener('DOMContentLoaded', () => {
  // 제목 애니메이션
  fadeInUp('.hero-title', {
    duration: 1.2,
    distance: 80
  });

  // 부제목 (지연)
  fadeInUp('.hero-subtitle', {
    duration: 1.0,
    distance: 60,
    delay: 0.3
  });

  // CTA 버튼들 순차적으로
  staggerFadeIn('.hero-cta', {
    stagger: 0.15,
    delay: 0.6
  });
});
```

### 스크롤 기반 섹션 애니메이션

```javascript
import { scrollReveal, parallax } from './assets/js/animations/gsap-animations.js';

// 각 섹션이 스크롤 시 나타남
scrollReveal('.about-section', { start: 'top 80%' });
scrollReveal('.projects-section', { start: 'top 80%' });
scrollReveal('.contact-section', { start: 'top 80%' });

// 배경 패럴랙스
parallax('.section-background', {
  distance: -100,
  scrub: true
});
```

### 프로젝트 카드 그리드

```javascript
import { staggerFadeIn, scrollReveal } from './assets/js/animations/gsap-animations.js';

// 스크롤 시 카드들이 순차적으로 나타남
scrollReveal('.project-card', {
  distance: 80,
  start: 'top 85%',
  onComplete: () => {
    // 카드 hover 이벤트 등록
    document.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('mouseenter', handleHover);
    });
  }
});
```

## 디버깅

ScrollTrigger 마커를 활성화하여 트리거 지점 확인:

```javascript
scrollReveal('.section', {
  markers: true  // 개발 모드에서만 사용
});
```

## 성능 최적화 팁

1. **will-change 속성 사용**
```css
.animate-element {
  will-change: transform, opacity;
}
```

2. **transform 속성만 애니메이션**
```javascript
// Good - GPU 가속
fadeInUp('.element');  // opacity + translateY

// Avoid - reflow 발생
gsap.to('.element', { left: 100 });  // 대신 x: 100 사용
```

3. **cleanup 사용**
```javascript
// SPA에서 페이지 전환 시 반드시 cleanup
cleanupAnimations();
```

## 문제 해결

### 애니메이션이 동작하지 않을 때

1. GSAP가 로드되었는지 확인
```javascript
console.log(gsap.version);  // 3.12.0 출력 확인
```

2. 요소가 DOM에 존재하는지 확인
```javascript
console.log(document.querySelector('.target'));
```

3. prefers-reduced-motion 확인
```javascript
console.log(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
```

### ScrollTrigger가 동작하지 않을 때

1. ScrollTrigger가 등록되었는지 확인
```javascript
console.log(gsap.globalPlugins);
```

2. 요소의 위치 확인 (markers: true 사용)

3. start/end 값 조정
```javascript
scrollReveal('.element', {
  start: 'top center',  // 다양한 값 시도
  markers: true
});
```

## 추가 리소스

- [GSAP 공식 문서](https://greensock.com/docs/)
- [ScrollTrigger 문서](https://greensock.com/docs/v3/Plugins/ScrollTrigger)
- [GSAP Ease Visualizer](https://greensock.com/ease-visualizer/)
