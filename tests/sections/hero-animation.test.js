// @TASK T2.2 - 히어로 섹션 텍스트 애니메이션 테스트
// @SPEC docs/planning/00-contract.md#hero-section
// @TEST tests/sections/hero-animation.test.js

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';
import { initHeroAnimation, cleanupHeroAnimation } from '../../assets/js/sections/hero.js';

/**
 * Hero Section Text Animation Test Suite
 *
 * 테스트 항목:
 * 1. 애니메이션 함수 존재 확인
 * 2. prefers-reduced-motion 대응 확인
 * 3. 요소 존재 확인
 * 4. 기본 기능 동작 확인
 */

describe('Hero Section Text Animation Tests', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Create JSDOM instance with hero HTML
    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
      </head>
      <body>
        <section id="hero">
          <div class="hero-content">
            <p class="hero-greeting">안녕하세요</p>
            <p class="hero-name">홍길동</p>
            <p class="hero-title">웹 퍼블리셔</p>
            <p class="hero-description">사용자 경험을 고려한 인터랙티브 웹을 만듭니다.</p>
            <a href="#projects" class="hero-cta">프로젝트 보기</a>
          </div>
        </section>
      </body>
      </html>
    `;

    dom = new JSDOM(html, {
      pretendToBeVisual: true,
      url: 'http://localhost',
    });

    document = dom.window.document;
    window = dom.window;

    // Mock matchMedia for prefers-reduced-motion
    window.matchMedia = vi.fn().mockImplementation((query) => ({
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

    // Set globals for GSAP
    global.window = window;
    global.document = document;
    global.getComputedStyle = window.getComputedStyle;
  });

  afterEach(() => {
    cleanupHeroAnimation();
    dom.window.close();
    vi.clearAllMocks();
  });

  describe('Hero Animation Module', () => {
    it('should export initHeroAnimation function', () => {
      expect(initHeroAnimation).toBeDefined();
      expect(typeof initHeroAnimation).toBe('function');
    });

    it('should export cleanupHeroAnimation function', () => {
      expect(cleanupHeroAnimation).toBeDefined();
      expect(typeof cleanupHeroAnimation).toBe('function');
    });
  });

  describe('Hero Animation Initialization', () => {
    it('should check for hero section element', () => {
      const heroElement = document.querySelector('#hero');
      expect(heroElement).toBeTruthy();
    });

    it('should return early if hero section does not exist', () => {
      // Remove hero section
      const heroElement = document.querySelector('#hero');
      heroElement.remove();

      const result = initHeroAnimation();

      // Should handle gracefully
      expect(result).toBeUndefined();
    });

    it('should initialize without errors when hero exists', () => {
      expect(() => initHeroAnimation()).not.toThrow();
    });
  });

  describe('Prefers Reduced Motion Support', () => {
    it('should check for prefers-reduced-motion', () => {
      initHeroAnimation();

      expect(window.matchMedia).toHaveBeenCalledWith(
        '(prefers-reduced-motion: reduce)'
      );
    });

    it('should disable animations when prefers-reduced-motion is true', () => {
      // Mock prefers-reduced-motion as true
      window.matchMedia = vi.fn().mockImplementation((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const result = initHeroAnimation();

      // Should return early without creating timeline
      expect(result).toBeUndefined();
    });

    it('should enable animations when prefers-reduced-motion is false', () => {
      const result = initHeroAnimation();

      // Should return a timeline object
      expect(result).toBeDefined();
    });
  });

  describe('Animation Sequence', () => {
    it('should have hero-greeting element', () => {
      const greetingElement = document.querySelector('.hero-greeting');
      expect(greetingElement).toBeTruthy();
      expect(greetingElement.textContent).toBe('안녕하세요');
    });

    it('should have hero-name element', () => {
      const nameElement = document.querySelector('.hero-name');
      expect(nameElement).toBeTruthy();
      expect(nameElement.textContent).toBe('홍길동');
    });

    it('should have hero-title element', () => {
      const titleElement = document.querySelector('.hero-title');
      expect(titleElement).toBeTruthy();
      expect(titleElement.textContent).toBe('웹 퍼블리셔');
    });

    it('should have hero-description element', () => {
      const descriptionElement = document.querySelector('.hero-description');
      expect(descriptionElement).toBeTruthy();
    });

    it('should have hero-cta button', () => {
      const ctaElement = document.querySelector('.hero-cta');
      expect(ctaElement).toBeTruthy();
      expect(ctaElement.tagName.toLowerCase()).toBe('a');
    });

    it('should split hero-name into letters for animation', () => {
      initHeroAnimation();

      const nameElement = document.querySelector('.hero-name');
      const letterElements = nameElement.querySelectorAll('.hero-name-letter');

      // Name should be split into individual letter spans
      expect(letterElements.length).toBeGreaterThan(0);
    });
  });

  describe('Animation Cleanup', () => {
    it('should cleanup hero animations', () => {
      // Initialize first
      initHeroAnimation();

      // Then cleanup (should not throw)
      expect(() => cleanupHeroAnimation()).not.toThrow();
    });

    it('should not throw error when cleaning up without initialization', () => {
      // Cleanup without initialization should not throw
      expect(() => cleanupHeroAnimation()).not.toThrow();
    });
  });

  describe('HTML Structure Validation', () => {
    it('should have all required hero elements', () => {
      const greeting = document.querySelector('.hero-greeting');
      const name = document.querySelector('.hero-name');
      const title = document.querySelector('.hero-title');
      const description = document.querySelector('.hero-description');
      const cta = document.querySelector('.hero-cta');

      expect(greeting).toBeTruthy();
      expect(name).toBeTruthy();
      expect(title).toBeTruthy();
      expect(description).toBeTruthy();
      expect(cta).toBeTruthy();
    });

    it('should have hero-content container', () => {
      const heroContent = document.querySelector('.hero-content');
      expect(heroContent).toBeTruthy();
    });

    it('should have hero section with correct id', () => {
      const hero = document.querySelector('#hero');
      expect(hero).toBeTruthy();
      expect(hero.tagName.toLowerCase()).toBe('section');
    });
  });

  describe('Animation Return Value', () => {
    it('should return timeline object when animation is enabled', () => {
      const timeline = initHeroAnimation();

      expect(timeline).toBeDefined();
      expect(timeline).toBeTruthy();
    });

    it('should return undefined when hero section is missing', () => {
      const heroElement = document.querySelector('#hero');
      heroElement.remove();

      const result = initHeroAnimation();
      expect(result).toBeUndefined();
    });

    it('should return undefined when prefers-reduced-motion is enabled', () => {
      window.matchMedia = vi.fn().mockImplementation((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      const result = initHeroAnimation();
      expect(result).toBeUndefined();
    });
  });
});
