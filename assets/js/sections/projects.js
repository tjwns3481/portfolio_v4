// @TASK T5.2 - 프로젝트 상세 모달 로직
// @TASK T5.3 - 프로젝트 섹션 스크롤 애니메이션
// @SPEC docs/planning/03-user-flow.md#프로젝트-상세-모달
// @TEST tests/sections/modal.test.js
// @TEST tests/sections/projects-animation.test.js

import portfolioData from '../data/data.js';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Animation State
 */
let scrollTriggers = [];
let modalTimeline = null;
let prefersReducedMotion = false;

/**
 * Modal Elements
 */
let modal = null;
let modalOverlay = null;
let modalClose = null;
let modalImage = null;
let modalTitle = null;
let modalDescription = null;
let modalTags = null;
let modalLinks = null;
let focusableElements = [];
let firstFocusableElement = null;
let lastFocusableElement = null;
let previouslyFocusedElement = null;

/**
 * Initialize Modal
 */
export function initModal() {
  // Get modal elements
  modal = document.getElementById('project-modal');
  if (!modal) return;

  modalOverlay = modal.querySelector('.modal-overlay');
  modalClose = modal.querySelector('.modal-close');
  modalImage = modal.querySelector('.modal-image');
  modalTitle = modal.querySelector('.modal-title');
  modalDescription = modal.querySelector('.modal-description');
  modalTags = modal.querySelector('.modal-tags');
  modalLinks = modal.querySelector('.modal-links');

  // Attach event listeners
  attachEventListeners();

  // Attach click handlers to project cards
  attachProjectCardListeners();
}

/**
 * Attach Event Listeners
 */
function attachEventListeners() {
  // Close button
  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  // Overlay click
  if (modalOverlay) {
    modalOverlay.addEventListener('click', closeModal);
  }

  // ESC key
  document.addEventListener('keydown', handleKeyDown);
}

/**
 * Attach Project Card Listeners
 */
function attachProjectCardListeners() {
  const projectCards = document.querySelectorAll('.project-item');

  projectCards.forEach((card, index) => {
    // Add data-project-id attribute if not exists
    if (!card.hasAttribute('data-project-id')) {
      card.setAttribute('data-project-id', index);
    }

    // Make cards clickable
    card.style.cursor = 'pointer';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('aria-label', `${portfolioData.projects.items[index]?.title || '프로젝트'} 상세보기`);

    // Click event
    card.addEventListener('click', () => {
      openModal(card);
    });

    // Keyboard event (Enter/Space)
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card);
      }
    });
  });
}

/**
 * Open Modal
 */
export function openModal(projectCard) {
  if (!modal) return;

  // Get project data
  const projectId = projectCard.getAttribute('data-project-id');
  const projectData = portfolioData.projects.items[projectId];

  if (!projectData) return;

  // Store currently focused element
  previouslyFocusedElement = document.activeElement;

  // Update modal content
  updateModalContent(projectData);

  // Open modal
  modal.classList.add('is-open');
  modal.setAttribute('aria-hidden', 'false');

  // Prevent body scroll
  document.body.style.overflow = 'hidden';

  // Animate modal open (GSAP)
  animateModalOpen();

  // Get focusable elements
  updateFocusableElements();

  // Focus on close button
  if (modalClose) {
    setTimeout(() => {
      modalClose.focus();
    }, prefersReducedMotion ? 0 : 100);
  }
}

/**
 * Close Modal
 */
export function closeModal() {
  if (!modal) return;

  // Animate modal close (GSAP)
  animateModalClose(() => {
    // Close modal after animation
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');

    // Restore body scroll
    document.body.style.overflow = '';

    // Restore focus to previously focused element
    if (previouslyFocusedElement) {
      previouslyFocusedElement.focus();
    }
  });
}

/**
 * Update Modal Content
 */
export function updateModalContent(projectData) {
  // Update image
  if (modalImage) {
    modalImage.src = projectData.images?.[0] || projectData.thumbnail || '';
    modalImage.alt = `${projectData.title} 스크린샷`;
  }

  // Update title
  if (modalTitle) {
    modalTitle.textContent = projectData.title || '';
  }

  // Update description
  if (modalDescription) {
    if (Array.isArray(projectData.description)) {
      modalDescription.innerHTML = projectData.description
        .map(paragraph => `<p>${paragraph}</p>`)
        .join('');
    } else {
      modalDescription.textContent = projectData.description || projectData.summary || '';
    }
  }

  // Update tags
  if (modalTags && projectData.tech) {
    modalTags.innerHTML = projectData.tech
      .map(tag => `<span class="tag">${tag}</span>`)
      .join('');
  }

  // Update links
  if (modalLinks) {
    const links = [];

    if (projectData.links?.live) {
      links.push(`<a href="${projectData.links.live}" target="_blank" rel="noopener noreferrer">라이브 보기</a>`);
    }

    if (projectData.links?.github) {
      links.push(`<a href="${projectData.links.github}" target="_blank" rel="noopener noreferrer">GitHub</a>`);
    }

    if (projectData.links?.figma) {
      links.push(`<a href="${projectData.links.figma}" target="_blank" rel="noopener noreferrer">Figma</a>`);
    }

    modalLinks.innerHTML = links.join('');
  }
}

/**
 * Handle Keyboard Events
 */
export function handleKeyDown(e) {
  if (!modal || !modal.classList.contains('is-open')) return;

  // ESC key - close modal
  if (e.key === 'Escape') {
    closeModal();
    return;
  }

  // Tab key - focus trap
  if (e.key === 'Tab') {
    trapFocus(e);
  }
}

/**
 * Focus Trap
 */
export function trapFocus(e) {
  updateFocusableElements();

  if (focusableElements.length === 0) return;

  if (e.shiftKey) {
    // Shift + Tab (backward)
    if (document.activeElement === firstFocusableElement) {
      e.preventDefault();
      lastFocusableElement.focus();
    }
  } else {
    // Tab (forward)
    if (document.activeElement === lastFocusableElement) {
      e.preventDefault();
      firstFocusableElement.focus();
    }
  }
}

/**
 * Update Focusable Elements
 */
function updateFocusableElements() {
  if (!modal) return;

  const focusableSelectors = [
    'button:not([disabled])',
    'a[href]',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(', ');

  focusableElements = Array.from(
    modal.querySelectorAll(focusableSelectors)
  );

  if (focusableElements.length > 0) {
    firstFocusableElement = focusableElements[0];
    lastFocusableElement = focusableElements[focusableElements.length - 1];
  }
}

/**
 * Initialize Projects Animation
 * @TASK T5.3 - 스크롤 애니메이션 초기화
 */
export function initProjectsAnimation() {
  // Check for reduced motion preference
  prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion) {
    // If user prefers reduced motion, make elements visible immediately
    const projectItems = document.querySelectorAll('.project-item');
    projectItems.forEach(item => {
      gsap.set(item, { opacity: 1, y: 0 });
    });
    return;
  }

  // Animate project cards on scroll
  const projectItems = document.querySelectorAll('.project-item');

  if (projectItems.length > 0) {
    const trigger = gsap.from(projectItems, {
      opacity: 0,
      y: 60,
      duration: 0.8,
      stagger: 0.15,
      ease: 'power3.out',
      force3D: true,
      scrollTrigger: {
        trigger: '#projects',
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    });

    // Store ScrollTrigger for cleanup
    if (trigger.scrollTrigger) {
      scrollTriggers.push(trigger.scrollTrigger);
    }
  }

  // Initialize modal animations
  initModalAnimations();
}

/**
 * Initialize Modal Animations (GSAP)
 * @TASK T5.3 - 모달 GSAP 애니메이션
 */
function initModalAnimations() {
  if (!modal) return;

  // Create a timeline for modal animations
  modalTimeline = gsap.timeline({ paused: true });

  if (!prefersReducedMotion) {
    // Overlay fade in
    modalTimeline.fromTo(
      '.modal-overlay',
      { opacity: 0 },
      { opacity: 1, duration: 0.3, ease: 'power2.out' },
      0
    );

    // Content scale + fade
    modalTimeline.fromTo(
      '.modal-content',
      { opacity: 0, scale: 0.9, y: 20 },
      { opacity: 1, scale: 1, y: 0, duration: 0.4, ease: 'power3.out' },
      0.1
    );
  }
}

/**
 * Animate Modal Open
 * @TASK T5.3 - 모달 열기 애니메이션
 */
function animateModalOpen() {
  if (prefersReducedMotion || !modalTimeline) {
    // Skip animation if reduced motion is preferred
    return;
  }

  // Play timeline
  modalTimeline.play(0);
}

/**
 * Animate Modal Close
 * @TASK T5.3 - 모달 닫기 애니메이션
 */
function animateModalClose(callback) {
  if (prefersReducedMotion) {
    // Skip animation, execute callback immediately
    if (callback) callback();
    return;
  }

  // Reverse animation
  gsap.to('.modal-overlay', {
    opacity: 0,
    duration: 0.2,
    ease: 'power2.in',
  });

  gsap.to('.modal-content', {
    opacity: 0,
    scale: 0.95,
    y: 10,
    duration: 0.3,
    ease: 'power2.in',
    onComplete: callback,
  });
}

/**
 * Cleanup Projects Animation
 * @TASK T5.3 - 애니메이션 클린업
 */
export function cleanupProjectsAnimation() {
  // Kill all ScrollTriggers
  scrollTriggers.forEach(trigger => {
    if (trigger && trigger.kill) {
      trigger.kill();
    }
  });
  scrollTriggers = [];

  // Kill modal timeline
  if (modalTimeline) {
    modalTimeline.kill();
    modalTimeline = null;
  }

  // Kill any remaining tweens
  gsap.killTweensOf('.project-item');
  gsap.killTweensOf('.modal-overlay');
  gsap.killTweensOf('.modal-content');
}

/**
 * Initialize on DOM ready
 */
if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initModal);
  } else {
    initModal();
  }
}
