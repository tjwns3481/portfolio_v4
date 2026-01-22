// @TASK T3.2 - About 섹션 스크롤 애니메이션
// @SPEC docs/planning/00-contract.md#about-section
// @TEST tests/sections/about-animation.test.js

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * About animation timeline instances
 * @type {Array<gsap.core.Timeline>}
 */
let aboutAnimations = [];

/**
 * Checks if user prefers reduced motion
 * @returns {boolean} True if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Initializes About section scroll animations
 *
 * Animation Sequence:
 * 1. Profile Image - Slide in from left (fadeInLeft)
 * 2. About Text - Slide in from right (fadeInRight)
 * 3. Highlight Cards - Sequential appearance (stagger)
 *
 * Uses ScrollTrigger for scroll-based reveal
 *
 * @returns {void}
 */
export function initAboutAnimation() {
  // Check if about section exists
  const aboutSection = document.querySelector('#about');
  if (!aboutSection) {
    console.warn('About section not found. Skipping about animation.');
    return;
  }

  // Disable animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    console.log('About animations disabled: prefers-reduced-motion detected');
    return;
  }

  // Get about elements
  const profileImage = aboutSection.querySelector('.profile-image');
  const aboutText = aboutSection.querySelector('.about-text');
  const highlights = aboutSection.querySelector('.highlights');
  const highlightItems = aboutSection.querySelectorAll('.highlight-item');

  // Validate elements exist
  if (!profileImage && !aboutText && !highlights) {
    console.warn('No animatable elements found in about section.');
    return;
  }

  // Clean up any existing animations before creating new ones
  cleanupAboutAnimation();

  // Animation 1: Profile Image - Slide in from left
  if (profileImage) {
    const profileAnimation = gsap.fromTo(profileImage,
      {
        opacity: 0,
        x: -80,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1.0,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: aboutSection,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    aboutAnimations.push(profileAnimation);
  }

  // Animation 2: About Text - Slide in from right
  if (aboutText) {
    const textAnimation = gsap.fromTo(aboutText,
      {
        opacity: 0,
        x: 80,
      },
      {
        opacity: 1,
        x: 0,
        duration: 1.0,
        ease: 'power3.out',
        delay: 0.2, // Slight delay after profile image
        scrollTrigger: {
          trigger: aboutSection,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    aboutAnimations.push(textAnimation);
  }

  // Animation 3: Highlight Cards - Sequential stagger
  if (highlightItems && highlightItems.length > 0) {
    const highlightAnimation = gsap.from(highlightItems, {
      opacity: 0,
      y: 60,
      duration: 0.8,
      ease: 'power3.out',
      stagger: {
        amount: 0.4, // Total stagger duration
        from: 'start', // Stagger from first to last
      },
      scrollTrigger: {
        trigger: highlights,
        start: 'top 70%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });

    aboutAnimations.push(highlightAnimation);
  }

  console.log('About animations initialized');
}

/**
 * Cleans up About section animations
 * Kills all timelines and ScrollTriggers
 */
export function cleanupAboutAnimation() {
  // Kill all animation timelines
  aboutAnimations.forEach(animation => {
    if (animation && animation.kill) {
      animation.kill();
    }
  });

  // Clear the array
  aboutAnimations = [];

  // Kill ScrollTriggers related to about section
  const triggers = ScrollTrigger.getAll();
  triggers.forEach(trigger => {
    if (trigger.vars.trigger &&
        (trigger.vars.trigger === '#about' ||
         trigger.vars.trigger.id === 'about' ||
         trigger.vars.trigger.closest('#about'))) {
      trigger.kill();
    }
  });

  console.log('About animations cleaned up');
}
