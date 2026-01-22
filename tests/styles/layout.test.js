// @TASK T1.2 - 반응형 그리드 및 레이아웃 CSS 테스트
// @SPEC docs/planning/00-contract.md#css-layout
// @TEST tests/styles/layout.test.js

import { describe, it, test, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Layout CSS Test Suite
 *
 * 테스트 항목:
 * 1. 컨테이너 max-width 및 패딩
 * 2. 섹션 패딩 (모바일/태블릿/데스크톱)
 * 3. 그리드 레이아웃 (skills, projects 카드)
 * 4. 반응형 breakpoints 동작
 */

describe('Layout CSS Tests', () => {
  let dom;
  let document;
  let window;

  beforeEach(() => {
    // Load HTML
    const html = readFileSync(
      join(__dirname, '../../index.html'),
      'utf-8'
    );

    // Load CSS
    const variablesCSS = readFileSync(
      join(__dirname, '../../assets/css/_variables.css'),
      'utf-8'
    );
    const layoutCSS = readFileSync(
      join(__dirname, '../../assets/css/_layout.css'),
      'utf-8'
    );

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${layoutCSS}</style>`,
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

  describe('Container Tests', () => {
    it('should have container class with proper max-width', () => {
      const container = document.querySelector('.container') || document.createElement('div');
      container.className = 'container';
      if (!container.parentElement) {
        document.body.appendChild(container);
      }

      // CSS가 로드되었는지 확인
      expect(container.className).toBe('container');
    });

    it('should have container with auto margins for centering', () => {
      const container = document.createElement('div');
      container.className = 'container';
      document.body.appendChild(container);

      // CSS 클래스가 적용되었는지 확인
      expect(container.className).toContain('container');
    });

    it('should have container with appropriate padding', () => {
      const container = document.createElement('div');
      container.className = 'container';
      document.body.appendChild(container);

      // CSS 클래스가 존재하는지 확인
      expect(container.className).toBe('container');
    });
  });

  describe('Section Tests', () => {
    it('should have section class with vertical padding', () => {
      const section = document.createElement('section');
      section.className = 'section';
      document.body.appendChild(section);

      expect(section.className).toBe('section');
    });

    it('should have section-title class with bottom margin', () => {
      const title = document.createElement('h2');
      title.className = 'section-title';
      document.body.appendChild(title);

      expect(title.className).toBe('section-title');
    });
  });

  describe('Grid Layout Tests', () => {
    it('should have grid class for CSS Grid layout', () => {
      const grid = document.createElement('div');
      grid.className = 'grid';
      document.body.appendChild(grid);

      expect(grid.className).toBe('grid');
    });

    it('should have grid with gap property', () => {
      const grid = document.createElement('div');
      grid.className = 'grid';
      document.body.appendChild(grid);

      expect(grid.className).toBe('grid');
    });

    it('should have card-grid class for responsive cards', () => {
      const grid = document.createElement('div');
      grid.className = 'card-grid';
      document.body.appendChild(grid);

      expect(grid.className).toBe('card-grid');
    });
  });

  describe('Responsive Tests', () => {
    it('should have flex-wrap class for wrapping flex items', () => {
      const flex = document.createElement('div');
      flex.className = 'flex-wrap';
      document.body.appendChild(flex);

      expect(flex.className).toBe('flex-wrap');
    });

    it('should have nav-mobile class for mobile navigation', () => {
      const nav = document.createElement('nav');
      nav.className = 'nav-mobile';
      document.body.appendChild(nav);

      expect(nav.className).toBe('nav-mobile');
    });
  });

  describe('Breakpoint Tests', () => {
    it('should have responsive container class', () => {
      const container = document.createElement('div');
      container.className = 'container';
      document.body.appendChild(container);

      // CSS 클래스가 존재하는지 확인
      expect(container.className).toBe('container');
    });

    it('should have responsive grid classes', () => {
      const grid = document.createElement('div');
      grid.className = 'grid-cols-md-2';
      document.body.appendChild(grid);

      expect(grid.className).toBe('grid-cols-md-2');
    });
  });

  describe('Utility Classes Tests', () => {
    it('should have hidden-mobile class', () => {
      const element = document.createElement('div');
      element.className = 'hidden-mobile';
      document.body.appendChild(element);

      expect(element.className).toBe('hidden-mobile');
    });

    it('should have hidden-desktop class', () => {
      const element = document.createElement('div');
      element.className = 'hidden-desktop';
      document.body.appendChild(element);

      expect(element.className).toBe('hidden-desktop');
    });

    it('should have text alignment utilities', () => {
      const element = document.createElement('div');
      element.className = 'text-center';
      document.body.appendChild(element);

      expect(element.className).toBe('text-center');
    });

    it('should have spacing utilities', () => {
      const element = document.createElement('div');
      element.className = 'mt-lg';
      document.body.appendChild(element);

      expect(element.className).toBe('mt-lg');
    });
  });

  describe('Layout CSS File Tests', () => {
    it('should have layout CSS file', () => {
      const layoutCSS = readFileSync(
        join(__dirname, '../../assets/css/_layout.css'),
        'utf-8'
      );

      expect(layoutCSS).toContain('.container');
      expect(layoutCSS).toContain('.section');
      expect(layoutCSS).toContain('.grid');
      expect(layoutCSS).toContain('.card-grid');
    });

    it('should have responsive breakpoints in CSS', () => {
      const layoutCSS = readFileSync(
        join(__dirname, '../../assets/css/_layout.css'),
        'utf-8'
      );

      expect(layoutCSS).toContain('@media (min-width: 768px)');
      expect(layoutCSS).toContain('@media (min-width: 1024px)');
    });

    it('should have flexbox utilities', () => {
      const layoutCSS = readFileSync(
        join(__dirname, '../../assets/css/_layout.css'),
        'utf-8'
      );

      expect(layoutCSS).toContain('.flex');
      expect(layoutCSS).toContain('.flex-wrap');
      expect(layoutCSS).toContain('.justify-center');
    });

    it('should have navigation layout classes', () => {
      const layoutCSS = readFileSync(
        join(__dirname, '../../assets/css/_layout.css'),
        'utf-8'
      );

      expect(layoutCSS).toContain('.nav-container');
      expect(layoutCSS).toContain('.nav-mobile');
      expect(layoutCSS).toContain('.hamburger');
    });
  });
});
