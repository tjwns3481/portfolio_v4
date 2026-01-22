// @TASK T0.4 - 메인 JavaScript 엔트리포인트
// @SPEC docs/planning/00-contract.md

import { initAnimations } from './animations/gsap-animations.js';
import {
  initHeroAnimation,
  cleanupHeroAnimation,
  initScrollIndicator,
  cleanupScrollIndicator,
} from './sections/hero.js';
import {
  initAboutAnimation,
  cleanupAboutAnimation,
} from './sections/about.js'; // @TASK T3.2
import {
  initSkillsAnimation,
  cleanupSkillsAnimation,
} from './sections/skills.js'; // @TASK T4.2
import {
  initModal,
  initProjectsAnimation,
  cleanupProjectsAnimation,
} from './sections/projects.js'; // @TASK T5.2, T5.3
import {
  initContactAnimation,
  cleanupContactAnimation,
} from './sections/contact.js'; // @TASK T6.1

// Initialize GSAP animations
const animations = initAnimations();

console.log('Portfolio initialized');

// Export animations for global access
window.animations = animations;

// Initialize hero section animations on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
  initHeroAnimation();
  initScrollIndicator(); // @TASK T2.3
  initAboutAnimation(); // @TASK T3.2
  initSkillsAnimation(); // @TASK T4.2
  initModal(); // @TASK T5.2
  initProjectsAnimation(); // @TASK T5.3
  initContactAnimation(); // @TASK T6.1
});

// Cleanup animations on page unload
window.addEventListener('beforeunload', () => {
  cleanupHeroAnimation();
  cleanupScrollIndicator(); // @TASK T2.3
  cleanupAboutAnimation(); // @TASK T3.2
  cleanupSkillsAnimation(); // @TASK T4.2
  cleanupProjectsAnimation(); // @TASK T5.3
  cleanupContactAnimation(); // @TASK T6.1
});
