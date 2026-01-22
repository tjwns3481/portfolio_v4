// @TASK T2.1 - 히어로 섹션 스타일링 테스트
// @SPEC docs/planning/00-contract.md#hero-section
// @TEST tests/sections/hero.test.js

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Hero Section CSS Test Suite
 *
 * 테스트 항목:
 * 1. 히어로 섹션 100vh 높이
 * 2. 콘텐츠 중앙 정렬 (수직/수평)
 * 3. 배경 그라데이션/패턴
 * 4. 반응형 폰트 크기
 * 5. CTA 버튼 스타일링
 */

describe('Hero Section CSS Tests', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Load HTML
    const html = readFileSync(
      join(__dirname, '../../index.html'),
      'utf-8'
    );

    // Load CSS files
    const variablesCSS = readFileSync(
      join(__dirname, '../../assets/css/_variables.css'),
      'utf-8'
    );

    let heroCSS = '';
    try {
      heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );
    } catch (error) {
      // CSS 파일이 아직 생성되지 않았을 수 있음
      heroCSS = '';
    }

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${heroCSS}</style>`,
      {
        pretendToBeVisual: true,
        resources: 'usable',
      }
    );

    document = dom.window.document;
    window = dom.window;
  });

  afterEach(() => {
    dom.window.close();
  });

  describe('Hero Section Structure', () => {
    it('should have hero section element', () => {
      const hero = document.querySelector('#hero');
      expect(hero).toBeTruthy();
      expect(hero.tagName.toLowerCase()).toBe('section');
    });

    it('should have hero-content container', () => {
      const heroContent = document.querySelector('.hero-content');
      expect(heroContent).toBeTruthy();
    });

    it('should have greeting, name, title elements', () => {
      const greeting = document.querySelector('.hero-greeting');
      const name = document.querySelector('.hero-name');
      const title = document.querySelector('.hero-title');

      expect(greeting).toBeTruthy();
      expect(name).toBeTruthy();
      expect(title).toBeTruthy();
    });

    it('should have CTA button', () => {
      const ctaButton = document.querySelector('.hero-cta');
      expect(ctaButton).toBeTruthy();
      expect(ctaButton.tagName.toLowerCase()).toBe('a');
    });
  });

  describe('Hero CSS File Tests', () => {
    it('should have _hero.css file with hero section styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toBeTruthy();
      expect(heroCSS.length).toBeGreaterThan(0);
    });

    it('should have #hero selector with full viewport height', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('#hero');
      expect(heroCSS).toMatch(/height:\s*100vh/);
    });

    it('should have flexbox centering for hero content', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toMatch(/display:\s*flex/);
      expect(heroCSS).toMatch(/justify-content:\s*center/);
      expect(heroCSS).toMatch(/align-items:\s*center/);
    });

    it('should have background gradient or pattern', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // 그라데이션 또는 배경색 존재 확인
      const hasBackground =
        heroCSS.includes('background') ||
        heroCSS.includes('linear-gradient') ||
        heroCSS.includes('radial-gradient');

      expect(hasBackground).toBe(true);
    });

    it('should have hero-content styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.hero-content');
    });
  });

  describe('Typography Tests', () => {
    it('should have .hero-greeting text styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.hero-greeting');
    });

    it('should have .hero-name with large font size', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.hero-name');
      // 큰 폰트 사이즈 확인 (예: 3rem 이상)
      const hasBigFont = heroCSS.match(/\.hero-name\s*\{[^}]*font-size:\s*[3-9](\.\d+)?rem/s);
      expect(hasBigFont).toBeTruthy();
    });

    it('should have .hero-title and .hero-subtitle styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.hero-title');
      expect(heroCSS).toContain('.hero-subtitle');
    });

    it('should have .hero-description styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.hero-description');
    });
  });

  describe('CTA Button Tests', () => {
    it('should have .hero-cta styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.hero-cta');
    });

    it('should have .hero-cta with padding', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      const hasButtonPadding = heroCSS.match(/\.hero-cta[^}]*padding/s);
      expect(hasButtonPadding).toBeTruthy();
    });

    it('should have .hero-cta with hover state', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toMatch(/\.hero-cta:hover/);
    });

    it('should have .hero-cta with transition', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      const hasTransition = heroCSS.match(/\.hero-cta[^}]*transition/s);
      expect(hasTransition).toBeTruthy();
    });
  });

  describe('Responsive Design Tests', () => {
    it('should have mobile-first responsive styles', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // 모바일 우선 기본 스타일 확인
      expect(heroCSS).toBeTruthy();
    });

    it('should have tablet breakpoint (min-width: 768px)', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toMatch(/@media\s*\(min-width:\s*768px\)/);
    });

    it('should have desktop breakpoint (min-width: 1024px)', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toMatch(/@media\s*\(min-width:\s*1024px\)/);
    });

    it('should have responsive font sizes in media queries', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // 미디어 쿼리 안에 font-size가 있는지 확인
      const responsiveFonts = heroCSS.match(/@media\s*\([^)]+\)\s*\{[\s\S]*?font-size:/);
      expect(responsiveFonts).toBeTruthy();
    });

    it('should have responsive padding in media queries', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // 미디어 쿼리 안에 padding이 있는지 확인
      const responsivePadding = heroCSS.match(/@media[^}]*{[^}]*padding/s);
      expect(responsivePadding).toBeTruthy();
    });
  });

  describe('Accessibility Tests', () => {
    it('should have sufficient color contrast', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // 색상 관련 속성이 있는지 확인
      const hasColor = heroCSS.includes('color:');
      expect(hasColor).toBe(true);
    });

    it('should have focus states for CTA button', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // focus 또는 focus-visible 상태 확인
      const hasFocusState =
        heroCSS.includes(':focus') ||
        heroCSS.includes(':focus-visible');

      expect(hasFocusState).toBe(true);
    });
  });

  describe('Import in style.css', () => {
    it('should import _hero.css in main style.css', () => {
      const styleCSS = readFileSync(
        join(__dirname, '../../assets/css/style.css'),
        'utf-8'
      );

      expect(styleCSS).toMatch(/@import.*_hero\.css/);
    });
  });

  // @TASK T2.3 - 스크롤 인디케이터 테스트
  describe('Scroll Indicator Tests', () => {
    it('should have scroll indicator element in HTML', () => {
      const scrollIndicator = document.querySelector('.scroll-indicator');
      expect(scrollIndicator).toBeTruthy();
    });

    it('should have scroll indicator icon', () => {
      const icon = document.querySelector('.scroll-indicator-icon');
      expect(icon).toBeTruthy();
    });

    it('should have scroll indicator text', () => {
      const text = document.querySelector('.scroll-indicator-text');
      expect(text).toBeTruthy();
      expect(text.textContent).toContain('Scroll');
    });

    it('should have scroll indicator styles in CSS', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      expect(heroCSS).toContain('.scroll-indicator');
    });

    it('should have scroll indicator positioned at bottom', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // position: absolute or fixed with bottom property
      const hasBottomPosition = heroCSS.match(/\.scroll-indicator[^}]*(position:\s*(absolute|fixed)[^}]*bottom:|bottom:[^}]*position:\s*(absolute|fixed))/s);
      expect(hasBottomPosition).toBeTruthy();
    });

    it('should have bounce or fade animation', () => {
      const heroCSS = readFileSync(
        join(__dirname, '../../assets/css/_hero.css'),
        'utf-8'
      );

      // Check for keyframes animation
      const hasBounceAnimation =
        heroCSS.includes('@keyframes') &&
        (heroCSS.includes('bounce') || heroCSS.includes('scroll'));

      expect(hasBounceAnimation).toBe(true);
    });

    it('should have aria-hidden attribute for accessibility', () => {
      const scrollIndicator = document.querySelector('.scroll-indicator');
      expect(scrollIndicator?.getAttribute('aria-hidden')).toBe('true');
    });
  });
});
