// @TASK T4.2 - Skills 섹션 스크롤 애니메이션
// @SPEC docs/planning/00-contract.md#skills-section
// @TEST tests/sections/skills-animation.test.js

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Skills animation instances
 * @type {Array<gsap.core.Tween|gsap.core.Timeline>}
 */
let skillsAnimations = [];

/**
 * Checks if user prefers reduced motion
 * @returns {boolean} True if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Initializes Skills section scroll animations
 *
 * Animation Sequence:
 * 1. Skill Category Cards - Sequential appearance with stagger
 * 2. Progress Bars - Animate from 0% to data-level value
 *
 * Uses ScrollTrigger for scroll-based reveal
 *
 * @returns {void}
 */
export function initSkillsAnimation() {
  // Check if skills section exists
  const skillsSection = document.querySelector('#skills');
  if (!skillsSection) {
    console.warn('Skills section not found. Skipping skills animation.');
    return;
  }

  // Disable animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    console.log('Skills animations disabled: prefers-reduced-motion detected');

    // Set progress bars to their final state immediately
    const progressBars = skillsSection.querySelectorAll('.skill-level');
    progressBars.forEach(bar => {
      const level = bar.getAttribute('data-level');
      if (level) {
        bar.style.width = `${level}%`;
      }
    });

    return;
  }

  // Get skill elements
  const skillsContent = skillsSection.querySelector('.skills-content');
  const skillCategories = skillsSection.querySelectorAll('.skill-category');
  const progressBars = skillsSection.querySelectorAll('.skill-level');

  // Validate elements exist
  if (!skillsContent || skillCategories.length === 0) {
    console.warn('No animatable elements found in skills section.');
    return;
  }

  // Clean up any existing animations before creating new ones
  cleanupSkillsAnimation();

  // Set initial state for progress bars (width: 0)
  progressBars.forEach(bar => {
    bar.style.width = '0%';
  });

  // Animation 1: Skill Categories - Sequential stagger
  if (skillCategories.length > 0) {
    const categoryAnimation = gsap.from(skillCategories, {
      opacity: 0,
      y: 60,
      duration: 0.8,
      ease: 'power3.out',
      stagger: {
        amount: 0.3, // Total stagger duration
        from: 'start', // Stagger from first to last
      },
      scrollTrigger: {
        trigger: skillsContent,
        start: 'top 70%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });

    skillsAnimations.push(categoryAnimation);
  }

  // Animation 2: Progress Bars - Animate from 0% to data-level value
  if (progressBars.length > 0) {
    progressBars.forEach(bar => {
      const targetLevel = bar.getAttribute('data-level');

      if (targetLevel) {
        const progressAnimation = gsap.to(bar, {
          width: `${targetLevel}%`,
          duration: 1.2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: bar.closest('.skill-category'),
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse',
          }
        });

        skillsAnimations.push(progressAnimation);
      }
    });
  }

  console.log('Skills animations initialized');
}

/**
 * Cleans up Skills section animations
 * Kills all timelines and ScrollTriggers
 */
export function cleanupSkillsAnimation() {
  // Kill all animation timelines
  skillsAnimations.forEach(animation => {
    if (animation && animation.kill) {
      animation.kill();
    }
  });

  // Clear the array
  skillsAnimations = [];

  // Kill ScrollTriggers related to skills section
  const triggers = ScrollTrigger.getAll();
  triggers.forEach(trigger => {
    if (trigger.vars.trigger) {
      const triggerElement = typeof trigger.vars.trigger === 'string'
        ? document.querySelector(trigger.vars.trigger)
        : trigger.vars.trigger;

      if (triggerElement &&
          (triggerElement === document.querySelector('#skills') ||
           triggerElement.closest('#skills'))) {
        trigger.kill();
      }
    }
  });

  console.log('Skills animations cleaned up');
}
