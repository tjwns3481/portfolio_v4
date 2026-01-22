// @TASK T0.4 - GSAP 애니메이션 테스트
// @SPEC docs/planning/00-contract.md
// @TEST tests/animations/gsap-animations.test.js

import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';

// Mock GSAP and ScrollTrigger
vi.mock('gsap', () => {
  const mockTimeline = {
    pause: vi.fn(),
    clear: vi.fn()
  };

  const mockGsap = vi.fn((target, vars) => mockTimeline);
  mockGsap.from = vi.fn((target, vars) => mockTimeline);
  mockGsap.to = vi.fn((target, vars) => mockTimeline);
  mockGsap.timeline = vi.fn(() => mockTimeline);
  mockGsap.registerPlugin = vi.fn();
  mockGsap.defaults = vi.fn();
  mockGsap.globalTimeline = mockTimeline;

  return {
    default: mockGsap
  };
});

vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: {
    disable: vi.fn(),
    getAll: vi.fn(() => [])
  }
}));

describe('GSAP Animations', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Create a new JSDOM instance for each test
    dom = new JSDOM('<!DOCTYPE html><html><body></body></html>', {
      url: 'http://localhost'
    });
    document = dom.window.document;
    window = dom.window;
    global.window = window;
    global.document = document;

    // Mock matchMedia
    window.matchMedia = vi.fn((query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn()
    }));
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('initAnimations', () => {
    it('should initialize animations when motion is not reduced', async () => {
      const { initAnimations } = await import('../../assets/js/animations/gsap-animations.js');
      const animations = initAnimations();

      expect(animations).toHaveProperty('fadeIn');
      expect(animations).toHaveProperty('fadeInUp');
      expect(animations).toHaveProperty('fadeInLeft');
      expect(animations).toHaveProperty('fadeInRight');
      expect(animations).toHaveProperty('staggerFadeIn');
      expect(animations).toHaveProperty('scrollReveal');
      expect(animations).toHaveProperty('parallax');
    });

    it('should disable animations when prefers-reduced-motion is set', async () => {
      window.matchMedia = vi.fn((query) => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn()
      }));

      const { initAnimations } = await import('../../assets/js/animations/gsap-animations.js');
      const animations = initAnimations();

      // Should return no-op functions
      expect(typeof animations.fadeIn).toBe('function');
      expect(typeof animations.fadeInUp).toBe('function');
    });
  });

  describe('Animation Functions', () => {
    it('should export fadeIn function', async () => {
      const { fadeIn } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof fadeIn).toBe('function');
    });

    it('should export fadeInUp function', async () => {
      const { fadeInUp } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof fadeInUp).toBe('function');
    });

    it('should export fadeInLeft function', async () => {
      const { fadeInLeft } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof fadeInLeft).toBe('function');
    });

    it('should export fadeInRight function', async () => {
      const { fadeInRight } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof fadeInRight).toBe('function');
    });

    it('should export staggerFadeIn function', async () => {
      const { staggerFadeIn } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof staggerFadeIn).toBe('function');
    });

    it('should export scrollReveal function', async () => {
      const { scrollReveal } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof scrollReveal).toBe('function');
    });

    it('should export parallax function', async () => {
      const { parallax } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof parallax).toBe('function');
    });
  });

  describe('cleanupAnimations', () => {
    it('should export cleanup function', async () => {
      const { cleanupAnimations } = await import('../../assets/js/animations/gsap-animations.js');
      expect(typeof cleanupAnimations).toBe('function');
    });
  });
});
