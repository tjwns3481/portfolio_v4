# Code Patterns

## GSAP 애니메이션 패턴

### 스크롤 트리거 기본
```javascript
gsap.from('.element', {
  scrollTrigger: {
    trigger: '.section',
    start: 'top 80%',
    toggleActions: 'play none none reverse'
  },
  y: 50,
  opacity: 0,
  duration: 0.8
});
```

### 스태거 효과
```javascript
gsap.from('.items', {
  y: 30,
  opacity: 0,
  stagger: 0.15,
  duration: 0.5
});
```

### 타임라인 순차 등장
```javascript
const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
tl.from('.item1', { y: 30, opacity: 0 })
  .from('.item2', { y: 30, opacity: 0 }, '-=0.3');
```

## CSS 패턴

### CSS 변수 활용
```css
.element {
  color: var(--color-text-primary);
  padding: var(--spacing-md);
}
```

### 반응형 브레이크포인트
```css
/* Mobile First */
.container { padding: 16px; }

@media (min-width: 768px) {
  .container { padding: 24px; }
}

@media (min-width: 1024px) {
  .container { padding: 32px; }
}
```

## 접근성 패턴

### 모션 감소 대응
```javascript
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (prefersReducedMotion) {
  gsap.globalTimeline.timeScale(0);
}
```
