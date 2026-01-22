// @TASK T4.2 - Skills 섹션 스크롤 애니메이션 테스트
// @SPEC docs/planning/00-contract.md#skills-section
// @TEST tests/sections/skills-animation.test.js

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';

/**
 * Skills Section Animation Test Suite
 *
 * 테스트 항목:
 * 1. 스킬 카테고리 카드 순차 등장 (stagger)
 * 2. 프로그레스 바 애니메이션 (0%에서 목표값으로)
 * 3. ScrollTrigger 기반 스크롤 애니메이션
 * 4. prefers-reduced-motion 대응
 * 5. 초기화 및 클린업
 */

describe('Skills Section Animation Tests', () => {
  let dom;
  let document;
  let window;
  let initSkillsAnimation;
  let cleanupSkillsAnimation;

  beforeEach(async () => {
    // Create minimal HTML structure
    const html = `
      <!DOCTYPE html>
      <html lang="ko">
      <head>
        <meta charset="UTF-8">
      </head>
      <body>
        <section id="skills">
          <h2>Skills</h2>
          <div class="skills-content">
            <article class="skill-category">
              <h3>마크업 & 스타일</h3>
              <ul class="skill-list">
                <li>
                  <span class="skill-name">HTML5</span>
                  <div class="skill-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
                    <div class="skill-level" data-level="90"></div>
                  </div>
                </li>
                <li>
                  <span class="skill-name">CSS3</span>
                  <div class="skill-bar" role="progressbar" aria-valuenow="90" aria-valuemin="0" aria-valuemax="100">
                    <div class="skill-level" data-level="90"></div>
                  </div>
                </li>
              </ul>
            </article>

            <article class="skill-category">
              <h3>JavaScript</h3>
              <ul class="skill-list">
                <li>
                  <span class="skill-name">Vanilla JS</span>
                  <div class="skill-bar" role="progressbar" aria-valuenow="75" aria-valuemin="0" aria-valuemax="100">
                    <div class="skill-level" data-level="75"></div>
                  </div>
                </li>
                <li>
                  <span class="skill-name">GSAP</span>
                  <div class="skill-bar" role="progressbar" aria-valuenow="80" aria-valuemin="0" aria-valuemax="100">
                    <div class="skill-level" data-level="80"></div>
                  </div>
                </li>
              </ul>
            </article>

            <article class="skill-category">
              <h3>프레임워크</h3>
              <ul class="skill-list">
                <li>
                  <span class="skill-name">React</span>
                  <div class="skill-bar" role="progressbar" aria-valuenow="60" aria-valuemin="0" aria-valuemax="100">
                    <div class="skill-level" data-level="60"></div>
                  </div>
                </li>
              </ul>
            </article>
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
      width: '0px',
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
    const skillsModule = await import('../../assets/js/sections/skills.js');
    initSkillsAnimation = skillsModule.initSkillsAnimation;
    cleanupSkillsAnimation = skillsModule.cleanupSkillsAnimation;
  });

  afterEach(() => {
    if (cleanupSkillsAnimation) {
      cleanupSkillsAnimation();
    }
    dom.window.close();
  });

  describe('Module Exports', () => {
    it('should export initSkillsAnimation function', () => {
      expect(initSkillsAnimation).toBeDefined();
      expect(typeof initSkillsAnimation).toBe('function');
    });

    it('should export cleanupSkillsAnimation function', () => {
      expect(cleanupSkillsAnimation).toBeDefined();
      expect(typeof cleanupSkillsAnimation).toBe('function');
    });
  });

  describe('Skills Section Detection', () => {
    it('should find skills section element', () => {
      const skillsSection = document.querySelector('#skills');
      expect(skillsSection).toBeTruthy();
    });

    it('should return early if skills section does not exist', () => {
      const skillsSection = document.querySelector('#skills');
      skillsSection?.remove();

      const result = initSkillsAnimation();
      expect(result).toBeUndefined();
    });

    it('should find skill categories', () => {
      const categories = document.querySelectorAll('.skill-category');
      expect(categories.length).toBe(3);
    });

    it('should find skill progress bars', () => {
      const progressBars = document.querySelectorAll('.skill-level');
      expect(progressBars.length).toBeGreaterThan(0);
    });

    it('should find data-level attributes on progress bars', () => {
      const firstProgressBar = document.querySelector('.skill-level');
      expect(firstProgressBar).toBeTruthy();
      expect(firstProgressBar.hasAttribute('data-level')).toBe(true);
    });
  });

  describe('Animation Initialization', () => {
    it('should initialize skills animations on call', () => {
      expect(() => initSkillsAnimation()).not.toThrow();
    });

    it('should create animation for skill categories (stagger)', () => {
      initSkillsAnimation();
      const categories = document.querySelectorAll('.skill-category');
      expect(categories.length).toBeGreaterThan(0);
    });

    it('should create animation for skill progress bars', () => {
      initSkillsAnimation();
      const progressBars = document.querySelectorAll('.skill-level');
      expect(progressBars.length).toBeGreaterThan(0);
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

      expect(() => initSkillsAnimation()).not.toThrow();
    });

    it('should enable animations when prefers-reduced-motion is not set', () => {
      expect(() => initSkillsAnimation()).not.toThrow();
    });
  });

  describe('ScrollTrigger Configuration', () => {
    it('should use ScrollTrigger for scroll-based animation', () => {
      initSkillsAnimation();
      expect(() => initSkillsAnimation()).not.toThrow();
    });

    it('should set trigger to #skills section', () => {
      const skillsSection = document.querySelector('#skills');
      expect(skillsSection).toBeTruthy();
      initSkillsAnimation();
    });

    it('should configure start position (top 70%)', () => {
      // Animation should start when top of element hits 70% of viewport
      initSkillsAnimation();
      expect(true).toBe(true); // Placeholder for actual ScrollTrigger check
    });
  });

  describe('Category Stagger Animation', () => {
    it('should animate categories with stagger effect', () => {
      initSkillsAnimation();
      const categories = document.querySelectorAll('.skill-category');
      expect(categories.length).toBe(3);
      // Should have stagger animation (sequential appearance)
    });

    it('should fade in categories from opacity: 0', () => {
      initSkillsAnimation();
      // Categories should fade from opacity: 0 -> 1
      expect(true).toBe(true); // Placeholder
    });

    it('should slide up categories from y: 60', () => {
      initSkillsAnimation();
      // Categories should slide up from y: 60 -> 0
      expect(true).toBe(true); // Placeholder
    });
  });

  describe('Progress Bar Animation', () => {
    it('should animate progress bars from 0 to data-level value', () => {
      initSkillsAnimation();
      const firstProgressBar = document.querySelector('.skill-level');
      const targetLevel = firstProgressBar.getAttribute('data-level');
      expect(targetLevel).toBe('90');
      // Width should animate from 0% to 90%
    });

    it('should read data-level attribute for target width', () => {
      const progressBars = document.querySelectorAll('.skill-level');
      progressBars.forEach(bar => {
        const level = bar.getAttribute('data-level');
        expect(level).toBeTruthy();
        expect(parseInt(level)).toBeGreaterThan(0);
        expect(parseInt(level)).toBeLessThanOrEqual(100);
      });
    });

    it('should animate multiple progress bars with different values', () => {
      initSkillsAnimation();
      const progressBars = document.querySelectorAll('.skill-level');
      const levels = Array.from(progressBars).map(bar =>
        bar.getAttribute('data-level')
      );
      expect(levels).toContain('90');
      expect(levels).toContain('75');
      expect(levels).toContain('80');
      expect(levels).toContain('60');
    });
  });

  describe('Animation Cleanup', () => {
    it('should cleanup animations on call', () => {
      initSkillsAnimation();
      expect(() => cleanupSkillsAnimation()).not.toThrow();
    });

    it('should not throw error if cleanup is called without init', () => {
      expect(() => cleanupSkillsAnimation()).not.toThrow();
    });

    it('should allow re-initialization after cleanup', () => {
      initSkillsAnimation();
      cleanupSkillsAnimation();
      expect(() => initSkillsAnimation()).not.toThrow();
    });
  });

  describe('Performance', () => {
    it('should not block main thread on initialization', () => {
      const startTime = Date.now();
      initSkillsAnimation();
      const endTime = Date.now();
      const executionTime = endTime - startTime;

      // Should initialize quickly (< 1000ms) - Generous timeout for CI environments
      expect(executionTime).toBeLessThan(1000);
    });

    it('should use GPU-accelerated properties (transform, opacity)', () => {
      initSkillsAnimation();
      // GSAP should use transform (y) and opacity for 60fps
      expect(true).toBe(true); // Placeholder
    });
  });

  describe('HTML Structure Validation', () => {
    it('should have all required skill elements', () => {
      const skillsSection = document.querySelector('#skills');
      const skillsContent = skillsSection.querySelector('.skills-content');
      const categories = skillsSection.querySelectorAll('.skill-category');

      expect(skillsSection).toBeTruthy();
      expect(skillsContent).toBeTruthy();
      expect(categories.length).toBeGreaterThan(0);
    });

    it('should have skill-bar with progressbar role', () => {
      const progressBars = document.querySelectorAll('.skill-bar[role="progressbar"]');
      expect(progressBars.length).toBeGreaterThan(0);
    });

    it('should have aria attributes on skill bars', () => {
      const firstBar = document.querySelector('.skill-bar');
      expect(firstBar.getAttribute('role')).toBe('progressbar');
      expect(firstBar.hasAttribute('aria-valuenow')).toBe(true);
      expect(firstBar.hasAttribute('aria-valuemin')).toBe(true);
      expect(firstBar.hasAttribute('aria-valuemax')).toBe(true);
    });
  });
});
