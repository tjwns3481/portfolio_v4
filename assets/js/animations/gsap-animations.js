// @TASK T0.4 - GSAP 애니메이션 모듈
// @SPEC docs/planning/00-contract.md

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// ScrollTrigger 플러그인 등록
gsap.registerPlugin(ScrollTrigger);

/**
 * Checks if user prefers reduced motion
 * @returns {boolean} True if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Default animation configuration
 */
const DEFAULT_DURATION = 0.8;
const DEFAULT_EASE = 'power3.out';
const DEFAULT_STAGGER = 0.15;

/**
 * Initializes GSAP animations
 * Sets up global configuration and returns animation utilities
 */
export function initAnimations() {
  // Disable animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    gsap.globalTimeline.pause();
    ScrollTrigger.disable();
    console.log('Animations disabled: prefers-reduced-motion detected');
    return {
      fadeIn: () => {},
      fadeInUp: () => {},
      fadeInLeft: () => {},
      fadeInRight: () => {},
      staggerFadeIn: () => {},
      scrollReveal: () => {},
      parallax: () => {}
    };
  }

  // GSAP global settings
  gsap.defaults({
    duration: DEFAULT_DURATION,
    ease: DEFAULT_EASE
  });

  console.log('GSAP animations initialized');

  return {
    fadeIn,
    fadeInUp,
    fadeInLeft,
    fadeInRight,
    staggerFadeIn,
    scrollReveal,
    parallax
  };
}

/**
 * Fade in animation
 * @param {string|Element|NodeList} target - Target element(s)
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function fadeIn(target, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  return gsap.from(target, {
    opacity: 0,
    duration: options.duration || DEFAULT_DURATION,
    ease: options.ease || DEFAULT_EASE,
    delay: options.delay || 0,
    onComplete: options.onComplete
  });
}

/**
 * Fade in with upward motion
 * @param {string|Element|NodeList} target - Target element(s)
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function fadeInUp(target, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  return gsap.from(target, {
    opacity: 0,
    y: options.distance || 60,
    duration: options.duration || DEFAULT_DURATION,
    ease: options.ease || DEFAULT_EASE,
    delay: options.delay || 0,
    onComplete: options.onComplete
  });
}

/**
 * Fade in with left-to-right motion
 * @param {string|Element|NodeList} target - Target element(s)
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function fadeInLeft(target, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  return gsap.from(target, {
    opacity: 0,
    x: options.distance || -60,
    duration: options.duration || DEFAULT_DURATION,
    ease: options.ease || DEFAULT_EASE,
    delay: options.delay || 0,
    onComplete: options.onComplete
  });
}

/**
 * Fade in with right-to-left motion
 * @param {string|Element|NodeList} target - Target element(s)
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function fadeInRight(target, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  return gsap.from(target, {
    opacity: 0,
    x: options.distance || 60,
    duration: options.duration || DEFAULT_DURATION,
    ease: options.ease || DEFAULT_EASE,
    delay: options.delay || 0,
    onComplete: options.onComplete
  });
}

/**
 * Staggered fade in animation for multiple elements
 * @param {string|Element|NodeList} targets - Target elements
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function staggerFadeIn(targets, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  return gsap.from(targets, {
    opacity: 0,
    y: options.distance || 40,
    duration: options.duration || DEFAULT_DURATION,
    ease: options.ease || DEFAULT_EASE,
    stagger: options.stagger || DEFAULT_STAGGER,
    delay: options.delay || 0,
    onComplete: options.onComplete
  });
}

/**
 * Scroll-triggered reveal animation
 * @param {string|Element|NodeList} target - Target element(s)
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function scrollReveal(target, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  const defaults = {
    opacity: 0,
    y: options.distance || 60,
    duration: options.duration || DEFAULT_DURATION,
    ease: options.ease || DEFAULT_EASE,
    scrollTrigger: {
      trigger: options.trigger || target,
      start: options.start || 'top 80%',
      end: options.end || 'bottom 20%',
      toggleActions: options.toggleActions || 'play none none reverse',
      markers: options.markers || false
    }
  };

  return gsap.from(target, defaults);
}

/**
 * Parallax scroll effect
 * @param {string|Element|NodeList} target - Target element(s)
 * @param {object} options - Animation options
 * @returns {gsap.core.Timeline}
 */
export function parallax(target, options = {}) {
  if (prefersReducedMotion()) return gsap.timeline();

  return gsap.to(target, {
    y: options.distance || -100,
    ease: 'none',
    scrollTrigger: {
      trigger: options.trigger || target,
      start: options.start || 'top bottom',
      end: options.end || 'bottom top',
      scrub: options.scrub !== undefined ? options.scrub : true,
      markers: options.markers || false
    }
  });
}

/**
 * Cleanup function to kill all ScrollTriggers and animations
 */
export function cleanupAnimations() {
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  gsap.globalTimeline.clear();
  console.log('GSAP animations cleaned up');
}
