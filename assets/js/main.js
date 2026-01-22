// @TASK T0.4 - 메인 JavaScript 엔트리포인트
// @SPEC docs/planning/00-contract.md

import { initAnimations } from './animations/gsap-animations.js';

// Initialize GSAP animations
const animations = initAnimations();

console.log('Portfolio initialized');

// Export animations for global access
window.animations = animations;

// Example usage (will be replaced with actual implementation):
// document.addEventListener('DOMContentLoaded', () => {
//   animations.fadeInUp('.hero-title', { duration: 1.2 });
//   animations.staggerFadeIn('.feature-card', { stagger: 0.2 });
//   animations.scrollReveal('.section');
// });
