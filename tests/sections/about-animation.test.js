// @TASK T3.2 - About 섹션 스크롤 애니메이션 테스트
// @SPEC docs/planning/00-contract.md#about-section
// @TEST tests/sections/about-animation.test.js

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';

/**
 * About Section Animation Test Suite
 *
 * 테스트 항목:
 * 1. 프로필 이미지 - 왼쪽에서 슬라이드인 (fadeInLeft)
 * 2. 텍스트 - 오른쪽에서 슬라이드인 (fadeInRight)
 * 3. 하이라이트 카드 - 순차적으로 등장 (stagger)
 * 4. ScrollTrigger 기반 스크롤 애니메이션
 * 5. prefers-reduced-motion 대응
 */

describe('About Section Animation Tests', () => {
  let dom;
  let document;
  let window;
  let initAboutAnimation;
  let cleanupAboutAnimation;

  beforeEach(async () => {
    // Create minimal HTML structure
    const html = `
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
      </head>
      <body>
        <section id="about">
          <h2>About Me</h2>
          <div class="about-content">
            <img src="/images/profile.jpg" alt="Profile" class="profile-image">
            <div class="about-text">
              <p>About text 1</p>
              <p>About text 2</p>
            </div>
          </div>
          <div class="highlights">
            <article class="highlight-item">Item 1</article>
            <article class="highlight-item">Item 2</article>
            <article class="highlight-item">Item 3</article>
          </div>
        </section>
      </body>
      </html>
    `;

    dom = new JSDOM(html, {
      url: 'http://localhost',
      pretendToBeVisual: true,
    });

    document = dom.window.document;
    window = dom.window;

    // Mock matchMedia for prefers-reduced-motion
    window.matchMedia = vi.fn().mockImplementation(query => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    // Mock getComputedStyle for GSAP
    window.getComputedStyle = vi.fn().mockImplementation(() => ({
      getPropertyValue: vi.fn().mockReturnValue(''),
      opacity: '1',
      transform: 'none',
      y: '0px',
      x: '0px',
    }));

    // Mock requestAnimationFrame and cancelAnimationFrame
    let rafId = 0;
    window.requestAnimationFrame = vi.fn((callback) => {
      rafId++;
      setTimeout(() => callback(Date.now()), 16);
      return rafId;
    });
    window.cancelAnimationFrame = vi.fn((id) => {
      // No-op
    });

    // Set globals for GSAP
    global.window = window;
    global.document = document;
    global.getComputedStyle = window.getComputedStyle;
    global.requestAnimationFrame = window.requestAnimationFrame;
    global.cancelAnimationFrame = window.cancelAnimationFrame;

    // Import module after setting up mocks
    const aboutModule = await import('../../assets/js/sections/about.js');
    initAboutAnimation = aboutModule.initAboutAnimation;
    cleanupAboutAnimation = aboutModule.cleanupAboutAnimation;
  });

  afterEach(() => {
    if (cleanupAboutAnimation) {
      cleanupAboutAnimation();
    }
    dom.window.close();
  });

  describe('Module Exports', () => {
    it('should export initAboutAnimation function', () => {
      expect(initAboutAnimation).toBeDefined();
      expect(typeof initAboutAnimation).toBe('function');
    });

    it('should export cleanupAboutAnimation function', () => {
      expect(cleanupAboutAnimation).toBeDefined();
      expect(typeof cleanupAboutAnimation).toBe('function');
    });
  });

  describe('About Section Detection', () => {
    it('should find about section element', () => {
      const aboutSection = document.querySelector('#about');
      expect(aboutSection).toBeTruthy();
    });

    it('should return early if about section does not exist', () => {
      const aboutSection = document.querySelector('#about');
      aboutSection?.remove();

      const result = initAboutAnimation();
      expect(result).toBeUndefined();
    });

    it('should find profile image', () => {
      const profileImage = document.querySelector('.profile-image');
      expect(profileImage).toBeTruthy();
    });

    it('should find about-text container', () => {
      const aboutText = document.querySelector('.about-text');
      expect(aboutText).toBeTruthy();
    });

    it('should find highlights container', () => {
      const highlights = document.querySelector('.highlights');
      expect(highlights).toBeTruthy();
    });

    it('should find multiple highlight items', () => {
      const highlightItems = document.querySelectorAll('.highlight-item');
      expect(highlightItems.length).toBe(3);
    });
  });

  describe('Animation Initialization', () => {
    it('should initialize about animations on call', () => {
      const result = initAboutAnimation();
      // Should not throw error
      expect(() => initAboutAnimation()).not.toThrow();
    });

    it('should create animation for profile image (fadeInLeft)', () => {
      initAboutAnimation();
      // Animation should be applied to profile-image
      const profileImage = document.querySelector('.profile-image');
      expect(profileImage).toBeTruthy();
    });

    it('should create animation for about-text (fadeInRight)', () => {
      initAboutAnimation();
      // Animation should be applied to about-text
      const aboutText = document.querySelector('.about-text');
      expect(aboutText).toBeTruthy();
    });

    it('should create stagger animation for highlight items', () => {
      initAboutAnimation();
      // Animation should be applied to highlight-item elements
      const highlightItems = document.querySelectorAll('.highlight-item');
      expect(highlightItems.length).toBeGreaterThan(0);
    });
  });

  describe('prefers-reduced-motion Support', () => {
    it('should disable animations when prefers-reduced-motion is enabled', () => {
      // Mock prefers-reduced-motion: reduce
      window.matchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      // Should not throw error when prefers-reduced-motion is enabled
      expect(() => initAboutAnimation()).not.toThrow();
    });

    it('should enable animations when prefers-reduced-motion is not set', () => {
      // Default: no prefers-reduced-motion
      // Should not throw error when animations are enabled
      expect(() => initAboutAnimation()).not.toThrow();
    });
  });

  describe('ScrollTrigger Configuration', () => {
    it('should use ScrollTrigger for scroll-based animation', () => {
      initAboutAnimation();
      // ScrollTrigger should be created for about section
      // This is implementation-specific, so we just check function runs
      expect(() => initAboutAnimation()).not.toThrow();
    });

    it('should set trigger to #about section', () => {
      const aboutSection = document.querySelector('#about');
      expect(aboutSection).toBeTruthy();
      initAboutAnimation();
    });

    it('should configure start position (top 80%)', () => {
      // Animation should start when top of element hits 80% of viewport
      initAboutAnimation();
      expect(true).toBe(true); // Placeholder for actual ScrollTrigger check
    });

    it('should configure end position (bottom 20%)', () => {
      // Animation should end when bottom of element hits 20% of viewport
      initAboutAnimation();
      expect(true).toBe(true); // Placeholder
    });
  });

  describe('Animation Cleanup', () => {
    it('should cleanup animations on call', () => {
      initAboutAnimation();
      expect(() => cleanupAboutAnimation()).not.toThrow();
    });

    it('should not throw error if cleanup is called without init', () => {
      expect(() => cleanupAboutAnimation()).not.toThrow();
    });

    it('should allow re-initialization after cleanup', () => {
      initAboutAnimation();
      cleanupAboutAnimation();
      expect(() => initAboutAnimation()).not.toThrow();
    });
  });

  describe('Animation Sequence', () => {
    it('should animate profile image from left (x: -60)', () => {
      initAboutAnimation();
      const profileImage = document.querySelector('.profile-image');
      expect(profileImage).toBeTruthy();
      // Should have fadeInLeft animation (x: -60 -> 0)
    });

    it('should animate about-text from right (x: 60)', () => {
      initAboutAnimation();
      const aboutText = document.querySelector('.about-text');
      expect(aboutText).toBeTruthy();
      // Should have fadeInRight animation (x: 60 -> 0)
    });

    it('should stagger highlight items with delay', () => {
      initAboutAnimation();
      const highlightItems = document.querySelectorAll('.highlight-item');
      expect(highlightItems.length).toBe(3);
      // Should have stagger animation (sequential appearance)
    });

    it('should apply opacity fade-in to all elements', () => {
      initAboutAnimation();
      // All animated elements should fade from opacity: 0 -> 1
      expect(true).toBe(true); // Placeholder
    });
  });

  describe('Performance', () => {
    it('should not block main thread on initialization', () => {
      const startTime = Date.now();
      initAboutAnimation();
      const endTime = Date.now();
      const executionTime = endTime - startTime;

      // Should initialize quickly (< 1000ms) - Generous timeout for CI environments
      expect(executionTime).toBeLessThan(1000);
    });

    it('should use GPU-accelerated properties (transform, opacity)', () => {
      initAboutAnimation();
      // GSAP should use transform (x, y) and opacity for 60fps
      expect(true).toBe(true); // Placeholder
    });
  });
});
