// @TASK T6.1 - Contact 섹션 스크롤 애니메이션
// @SPEC docs/planning/00-contract.md#contact-section
// @TEST tests/sections/contact-animation.test.js

import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Contact animation instances
 * @type {Array<gsap.core.Tween|gsap.core.Timeline>}
 */
let contactAnimations = [];

/**
 * Checks if user prefers reduced motion
 * @returns {boolean} True if user prefers reduced motion
 */
const prefersReducedMotion = () => {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Initializes Contact section scroll animations
 *
 * Animation Sequence:
 * 1. Section Title - Fade in
 * 2. Section Description - Fade in
 * 3. Email Button - Scale + Fade in
 * 4. Social Links - Sequential appearance (stagger)
 * 5. Footer - Fade in
 *
 * Uses ScrollTrigger for scroll-based reveal
 *
 * @returns {void}
 */
export function initContactAnimation() {
  // Check if contact section exists
  const contactSection = document.querySelector('#contact');
  if (!contactSection) {
    console.warn('Contact section not found. Skipping contact animation.');
    return;
  }

  // Disable animations if user prefers reduced motion
  if (prefersReducedMotion()) {
    console.log('Contact animations disabled: prefers-reduced-motion detected');
    return;
  }

  // Get contact elements
  const contactHeading = contactSection.querySelector('#contact-heading');
  const sectionDescription = contactSection.querySelector('.section-description');
  const emailLink = contactSection.querySelector('.email-link');
  const socialLinks = contactSection.querySelectorAll('.social-link');
  const footer = document.querySelector('footer');

  // Validate elements exist
  if (!contactHeading && !emailLink && !footer) {
    console.warn('No animatable elements found in contact section.');
    return;
  }

  // Clean up any existing animations before creating new ones
  cleanupContactAnimation();

  // Animation 1: Contact Heading - Fade in
  if (contactHeading) {
    const headingAnimation = gsap.fromTo(contactHeading,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contactSection,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    contactAnimations.push(headingAnimation);
  }

  // Animation 2: Section Description - Fade in
  if (sectionDescription) {
    const descriptionAnimation = gsap.fromTo(sectionDescription,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.1,
        scrollTrigger: {
          trigger: contactSection,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    contactAnimations.push(descriptionAnimation);
  }

  // Animation 3: Email Link - Scale + Fade in
  if (emailLink) {
    const emailAnimation = gsap.fromTo(emailLink,
      {
        opacity: 0,
        scale: 0.9,
        y: 30,
      },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        delay: 0.2,
        scrollTrigger: {
          trigger: contactSection,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    contactAnimations.push(emailAnimation);
  }

  // Animation 4: Social Links - Sequential stagger
  if (socialLinks && socialLinks.length > 0) {
    const socialAnimation = gsap.from(socialLinks, {
      opacity: 0,
      y: 30,
      duration: 0.6,
      ease: 'power3.out',
      stagger: {
        amount: 0.2,
        from: 'start',
      },
      scrollTrigger: {
        trigger: contactSection,
        start: 'top 70%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      }
    });

    contactAnimations.push(socialAnimation);
  }

  // Animation 5: Footer - Fade in
  if (footer) {
    const footerAnimation = gsap.fromTo(footer,
      {
        opacity: 0,
        y: 40,
      },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: footer,
          start: 'top 90%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        }
      }
    );

    contactAnimations.push(footerAnimation);
  }

  console.log('Contact animations initialized');
}

/**
 * Cleans up Contact section animations
 * Kills all timelines and ScrollTriggers
 */
export function cleanupContactAnimation() {
  // Kill all animation timelines
  contactAnimations.forEach(animation => {
    if (animation && animation.kill) {
      animation.kill();
    }
  });

  // Clear the array
  contactAnimations = [];

  // Kill ScrollTriggers related to contact section
  const triggers = ScrollTrigger.getAll();
  triggers.forEach(trigger => {
    if (trigger.vars.trigger) {
      const triggerElement = typeof trigger.vars.trigger === 'string'
        ? document.querySelector(trigger.vars.trigger)
        : trigger.vars.trigger;

      if (triggerElement &&
          (triggerElement === document.querySelector('#contact') ||
           triggerElement === document.querySelector('footer') ||
           triggerElement.closest('#contact'))) {
        trigger.kill();
      }
    }
  });

  console.log('Contact animations cleaned up');
}
