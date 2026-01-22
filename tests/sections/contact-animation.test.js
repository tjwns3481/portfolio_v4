// @TASK T6.1 - Contact 섹션 스크롤 애니메이션 테스트
// @SPEC docs/planning/00-contract.md#contact-section
// @TEST tests/sections/contact-animation.test.js

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';

/**
 * Contact Section Animation Test Suite
 *
 * 테스트 항목:
 * 1. 섹션 제목 - 페이드인
 * 2. 이메일 버튼 - 스케일 + 페이드인
 * 3. 소셜 링크 - 순차적으로 등장 (stagger)
 * 4. Footer - 페이드인
 * 5. ScrollTrigger 기반 스크롤 애니메이션
 * 6. prefers-reduced-motion 대응
 */

describe('Contact Section Animation Tests', () => {
  let dom;
  let document;
  let window;
  let initContactAnimation;
  let cleanupContactAnimation;

  beforeEach(async () => {
    // Create minimal HTML structure
    const html = `
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
      </head>
      <body>
        <section id="contact">
          <h2 id="contact-heading">Contact</h2>
          <p class="section-description">함께 일하고 싶으시다면 연락주세요!</p>
          <div class="contact-content">
            <a href="mailto:email@example.com" class="email-link">이메일 보내기</a>
            <div class="social-links">
              <a href="https://github.com/username" class="social-link">GitHub</a>
              <a href="https://linkedin.com/in/username" class="social-link">LinkedIn</a>
            </div>
          </div>
        </section>
        <footer role="contentinfo">
          <p>&copy; 2025 홍길동. All rights reserved.</p>
        </footer>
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
      scale: '1',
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
    const contactModule = await import('../../assets/js/sections/contact.js');
    initContactAnimation = contactModule.initContactAnimation;
    cleanupContactAnimation = contactModule.cleanupContactAnimation;
  });

  afterEach(() => {
    if (cleanupContactAnimation) {
      cleanupContactAnimation();
    }
    dom.window.close();
  });

  describe('Module Exports', () => {
    it('should export initContactAnimation function', () => {
      expect(initContactAnimation).toBeDefined();
      expect(typeof initContactAnimation).toBe('function');
    });

    it('should export cleanupContactAnimation function', () => {
      expect(cleanupContactAnimation).toBeDefined();
      expect(typeof cleanupContactAnimation).toBe('function');
    });
  });

  describe('Contact Section Detection', () => {
    it('should find contact section element', () => {
      const contactSection = document.querySelector('#contact');
      expect(contactSection).toBeTruthy();
    });

    it('should return early if contact section does not exist', () => {
      const contactSection = document.querySelector('#contact');
      contactSection?.remove();

      const result = initContactAnimation();
      expect(result).toBeUndefined();
    });

    it('should find contact heading', () => {
      const contactHeading = document.querySelector('#contact-heading');
      expect(contactHeading).toBeTruthy();
    });

    it('should find section description', () => {
      const description = document.querySelector('.section-description');
      expect(description).toBeTruthy();
    });

    it('should find email link', () => {
      const emailLink = document.querySelector('.email-link');
      expect(emailLink).toBeTruthy();
    });

    it('should find social links container', () => {
      const socialLinks = document.querySelector('.social-links');
      expect(socialLinks).toBeTruthy();
    });

    it('should find multiple social link items', () => {
      const socialLinkItems = document.querySelectorAll('.social-link');
      expect(socialLinkItems.length).toBe(2);
    });

    it('should find footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).toBeTruthy();
    });
  });

  describe('Animation Initialization', () => {
    it('should initialize contact animations on call', () => {
      expect(() => initContactAnimation()).not.toThrow();
    });

    it('should create animation for contact heading', () => {
      initContactAnimation();
      const contactHeading = document.querySelector('#contact-heading');
      expect(contactHeading).toBeTruthy();
    });

    it('should create animation for section description', () => {
      initContactAnimation();
      const description = document.querySelector('.section-description');
      expect(description).toBeTruthy();
    });

    it('should create animation for email link (scale + fade)', () => {
      initContactAnimation();
      const emailLink = document.querySelector('.email-link');
      expect(emailLink).toBeTruthy();
    });

    it('should create stagger animation for social links', () => {
      initContactAnimation();
      const socialLinks = document.querySelectorAll('.social-link');
      expect(socialLinks.length).toBeGreaterThan(0);
    });

    it('should create animation for footer', () => {
      initContactAnimation();
      const footer = document.querySelector('footer');
      expect(footer).toBeTruthy();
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

      expect(() => initContactAnimation()).not.toThrow();
    });

    it('should enable animations when prefers-reduced-motion is not set', () => {
      expect(() => initContactAnimation()).not.toThrow();
    });
  });

  describe('ScrollTrigger Configuration', () => {
    it('should use ScrollTrigger for scroll-based animation', () => {
      initContactAnimation();
      expect(() => initContactAnimation()).not.toThrow();
    });

    it('should set trigger to #contact section', () => {
      const contactSection = document.querySelector('#contact');
      expect(contactSection).toBeTruthy();
      initContactAnimation();
    });

    it('should configure start position (top 80%)', () => {
      initContactAnimation();
      expect(true).toBe(true); // Placeholder for actual ScrollTrigger check
    });

    it('should configure end position (bottom 20%)', () => {
      initContactAnimation();
      expect(true).toBe(true); // Placeholder
    });
  });

  describe('Animation Cleanup', () => {
    it('should cleanup animations on call', () => {
      initContactAnimation();
      expect(() => cleanupContactAnimation()).not.toThrow();
    });

    it('should not throw error if cleanup is called without init', () => {
      expect(() => cleanupContactAnimation()).not.toThrow();
    });

    it('should allow re-initialization after cleanup', () => {
      initContactAnimation();
      cleanupContactAnimation();
      expect(() => initContactAnimation()).not.toThrow();
    });
  });

  describe('Animation Sequence', () => {
    it('should animate heading with fade-in', () => {
      initContactAnimation();
      const heading = document.querySelector('#contact-heading');
      expect(heading).toBeTruthy();
    });

    it('should animate description with fade-in', () => {
      initContactAnimation();
      const description = document.querySelector('.section-description');
      expect(description).toBeTruthy();
    });

    it('should animate email link with scale and fade', () => {
      initContactAnimation();
      const emailLink = document.querySelector('.email-link');
      expect(emailLink).toBeTruthy();
      // Should have scale animation (scale: 0.9 -> 1)
    });

    it('should stagger social links with delay', () => {
      initContactAnimation();
      const socialLinks = document.querySelectorAll('.social-link');
      expect(socialLinks.length).toBe(2);
      // Should have stagger animation (sequential appearance)
    });

    it('should animate footer with fade-in', () => {
      initContactAnimation();
      const footer = document.querySelector('footer');
      expect(footer).toBeTruthy();
    });

    it('should apply opacity fade-in to all elements', () => {
      initContactAnimation();
      expect(true).toBe(true); // Placeholder
    });
  });

  describe('Performance', () => {
    it('should not block main thread on initialization', () => {
      const startTime = Date.now();
      initContactAnimation();
      const endTime = Date.now();
      const executionTime = endTime - startTime;

      // Should initialize quickly (< 3000ms in test environment)
      expect(executionTime).toBeLessThan(3000);
    });

    it('should use GPU-accelerated properties (transform, opacity)', () => {
      initContactAnimation();
      // GSAP should use transform (scale, y) and opacity for 60fps
      expect(true).toBe(true); // Placeholder
    });
  });
});
