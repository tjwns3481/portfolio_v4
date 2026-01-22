// @TASK T2.2 - 히어로 섹션 텍스트 애니메이션
// @SPEC docs/planning/00-contract.md#hero-section
// @TEST tests/sections/hero-animation.test.js

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * Hero animation timeline instance
 * @type {gsap.core.Timeline|null}
 */
let heroTimeline = null;

/**
 * Checks if user prefers reduced motion
 * @returns {boolean} True if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Initializes hero section text animations
 *
 * Animation Sequence:
 * 1. Greeting (.hero-greeting) - Fade in
 * 2. Name (.hero-name) - Character-by-character reveal OR fade in
 * 3. Title (.hero-title) - Fade in
 * 4. Description (.hero-description) - Fade in
 * 5. CTA Button (.hero-cta) - Fade in
 *
 * @returns {gsap.core.Timeline|null} Returns timeline or null if disabled
 */
export function initHeroAnimation() {
  // Check if hero section exists
  const heroSection = document.querySelector('#hero');
  if (!heroSection) {
    console.warn('Hero section not found. Skipping hero animation.');
    return;
  }

  // Disable animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    console.log('Hero animations disabled: prefers-reduced-motion detected');
    return;
  }

  // Get hero elements
  const greeting = heroSection.querySelector('.hero-greeting');
  const name = heroSection.querySelector('.hero-name');
  const title = heroSection.querySelector('.hero-title');
  const description = heroSection.querySelector('.hero-description');
  const cta = heroSection.querySelector('.hero-cta');

  // Validate required elements exist
  if (!greeting || !name || !title || !description || !cta) {
    console.warn('Some hero elements are missing. Animation may not work correctly.');
  }

  // Create GSAP timeline
  heroTimeline = gsap.timeline({
    defaults: {
      duration: 0.8,
      ease: 'power3.out',
    },
  });

  // Animation Sequence
  // 1. Greeting - Fade in from opacity 0
  if (greeting) {
    heroTimeline.from(greeting, {
      opacity: 0,
      y: 20,
      duration: 0.6,
    }, 0.2);
  }

  // 2. Name - Character-by-character reveal (stagger effect on letters)
  // Split name into letters for character animation
  if (name) {
    const nameText = name.textContent;
    const letters = nameText.split('');

    // Wrap each letter in a span for individual animation
    name.innerHTML = letters
      .map(letter => `<span class="hero-name-letter">${letter}</span>`)
      .join('');

    const nameLetters = name.querySelectorAll('.hero-name-letter');

    heroTimeline.from(nameLetters, {
      opacity: 0,
      y: 30,
      rotationX: -90,
      transformOrigin: '50% 50%',
      duration: 0.6,
      stagger: 0.05, // Stagger each letter by 50ms
    }, 0.5);
  }

  // 3. Title - Fade in with upward motion
  if (title) {
    heroTimeline.from(title, {
      opacity: 0,
      y: 20,
      duration: 0.7,
    }, 1.2);
  }

  // 4. Description - Fade in with upward motion
  if (description) {
    heroTimeline.from(description, {
      opacity: 0,
      y: 20,
      duration: 0.7,
    }, 1.5);
  }

  // 5. CTA Button - Fade in with scale effect
  if (cta) {
    heroTimeline.from(cta, {
      opacity: 0,
      y: 20,
      scale: 0.9,
      duration: 0.7,
    }, 1.8);
  }

  console.log('Hero animations initialized');
  return heroTimeline;
}

/**
 * Cleans up hero animations
 * Kills the timeline and resets state
 */
export function cleanupHeroAnimation() {
  if (heroTimeline) {
    heroTimeline.kill();
    heroTimeline = null;
    console.log('Hero animations cleaned up');
  }
}

/**
 * Alternative: Simple fade-in animation (fallback for reduced motion)
 * Can be used when character animation is too complex
 */
export function initSimpleHeroAnimation() {
  const heroSection = document.querySelector('#hero');
  if (!heroSection) return;

  if (prefersReducedMotion()) {
    console.log('Simple hero animations disabled: prefers-reduced-motion detected');
    return;
  }

  const elements = heroSection.querySelectorAll(
    '.hero-greeting, .hero-name, .hero-title, .hero-description, .hero-cta'
  );

  heroTimeline = gsap.timeline({
    defaults: {
      duration: 0.8,
      ease: 'power3.out',
    },
  });

  heroTimeline.from(elements, {
    opacity: 0,
    y: 30,
    stagger: 0.2,
  });

  console.log('Simple hero animations initialized');
  return heroTimeline;
}

// @TASK T2.3 - 스크롤 인디케이터
// @SPEC docs/planning/00-contract.md#hero-section
// @TEST tests/sections/hero.test.js

/**
 * Initializes scroll indicator functionality
 * - Click handler for smooth scroll to next section
 * - ScrollTrigger for fade out on scroll
 *
 * @returns {void}
 */
export function initScrollIndicator() {
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (!scrollIndicator) {
    console.warn('Scroll indicator not found. Skipping initialization.');
    return;
  }

  // Click handler - scroll to next section (#about)
  scrollIndicator.addEventListener('click', handleScrollIndicatorClick);

  // ScrollTrigger - fade out on scroll
  if (!prefersReducedMotion() && typeof ScrollTrigger !== 'undefined') {
    ScrollTrigger.create({
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      onUpdate: (self) => {
        // Fade out as user scrolls
        const opacity = 1 - self.progress;
        scrollIndicator.style.opacity = opacity.toString();

        // Hide completely when scrolled 50%
        if (self.progress > 0.5) {
          scrollIndicator.classList.add('hidden');
        } else {
          scrollIndicator.classList.remove('hidden');
        }
      },
    });

    console.log('Scroll indicator ScrollTrigger initialized');
  }

  console.log('Scroll indicator initialized');
}

/**
 * Click handler for scroll indicator
 * Smoothly scrolls to #about section
 *
 * @param {Event} event - Click event
 */
export function handleScrollIndicatorClick(event) {
  event.preventDefault();

  const aboutSection = document.querySelector('#about');
  if (aboutSection) {
    aboutSection.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }
}

/**
 * Cleanup scroll indicator
 * Removes event listeners
 */
export function cleanupScrollIndicator() {
  const scrollIndicator = document.querySelector('.scroll-indicator');
  if (scrollIndicator) {
    scrollIndicator.removeEventListener('click', handleScrollIndicatorClick);
    console.log('Scroll indicator cleaned up');
  }
}
