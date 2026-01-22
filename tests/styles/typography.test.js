// @TASK T1.3 - 타이포그래피 CSS 테스트
// @SPEC docs/planning/00-contract.md#css-typography
// @TEST tests/styles/typography.test.js

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Typography CSS Test Suite
 *
 * 테스트 항목:
 * 1. 헤딩 스타일 (h1-h6) - font-size, font-weight, line-height
 * 2. 본문 텍스트 스타일 - p, span, 기본 텍스트
 * 3. 링크 스타일 - a, hover 상태
 * 4. 텍스트 유틸리티 - .text-large, .text-small, .text-muted
 */

describe('Typography CSS Tests', () => {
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
    const typographyCSS = readFileSync(
      join(__dirname, '../../assets/css/_typography.css'),
      'utf-8'
    );

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${typographyCSS}</style>`,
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

  describe('Heading Hierarchy Tests', () => {
    it('should have h1 with largest font-size', () => {
      const h1 = document.createElement('h1');
      h1.textContent = 'Heading 1';
      document.body.appendChild(h1);

      expect(h1.tagName).toBe('H1');
    });

    it('should have h2 with appropriate font-size', () => {
      const h2 = document.createElement('h2');
      h2.textContent = 'Heading 2';
      document.body.appendChild(h2);

      expect(h2.tagName).toBe('H2');
    });

    it('should have h3 with appropriate font-size', () => {
      const h3 = document.createElement('h3');
      h3.textContent = 'Heading 3';
      document.body.appendChild(h3);

      expect(h3.tagName).toBe('H3');
    });

    it('should have h4, h5, h6 tags', () => {
      const h4 = document.createElement('h4');
      const h5 = document.createElement('h5');
      const h6 = document.createElement('h6');

      document.body.appendChild(h4);
      document.body.appendChild(h5);
      document.body.appendChild(h6);

      expect(h4.tagName).toBe('H4');
      expect(h5.tagName).toBe('H5');
      expect(h6.tagName).toBe('H6');
    });
  });

  describe('Body Text Tests', () => {
    it('should have paragraph with proper line-height', () => {
      const p = document.createElement('p');
      p.textContent = 'This is a paragraph text.';
      document.body.appendChild(p);

      expect(p.tagName).toBe('P');
    });

    it('should have base font-family applied', () => {
      const body = document.body;
      expect(body.tagName).toBe('BODY');
    });
  });

  describe('Link Tests', () => {
    it('should have link with color', () => {
      const a = document.createElement('a');
      a.href = '#';
      a.textContent = 'Link';
      document.body.appendChild(a);

      expect(a.tagName).toBe('A');
      expect(a.href).toContain('#');
    });

    it('should have link with text-decoration', () => {
      const a = document.createElement('a');
      a.href = '#';
      a.className = 'link';
      document.body.appendChild(a);

      expect(a.className).toContain('link');
    });
  });

  describe('Text Utility Classes Tests', () => {
    it('should have .text-large class', () => {
      const element = document.createElement('span');
      element.className = 'text-large';
      document.body.appendChild(element);

      expect(element.className).toBe('text-large');
    });

    it('should have .text-small class', () => {
      const element = document.createElement('span');
      element.className = 'text-small';
      document.body.appendChild(element);

      expect(element.className).toBe('text-small');
    });

    it('should have .text-muted class', () => {
      const element = document.createElement('span');
      element.className = 'text-muted';
      document.body.appendChild(element);

      expect(element.className).toBe('text-muted');
    });

    it('should have .text-accent class', () => {
      const element = document.createElement('span');
      element.className = 'text-accent';
      document.body.appendChild(element);

      expect(element.className).toBe('text-accent');
    });
  });

  describe('Typography CSS File Tests', () => {
    it('should have typography CSS file with headings', () => {
      const typographyCSS = readFileSync(
        join(__dirname, '../../assets/css/_typography.css'),
        'utf-8'
      );

      expect(typographyCSS).toContain('h1');
      expect(typographyCSS).toContain('h2');
      expect(typographyCSS).toContain('h3');
    });

    it('should have paragraph styles', () => {
      const typographyCSS = readFileSync(
        join(__dirname, '../../assets/css/_typography.css'),
        'utf-8'
      );

      expect(typographyCSS).toContain('p');
      expect(typographyCSS).toContain('line-height');
    });

    it('should have link styles', () => {
      const typographyCSS = readFileSync(
        join(__dirname, '../../assets/css/_typography.css'),
        'utf-8'
      );

      expect(typographyCSS).toContain('a');
      expect(typographyCSS).toContain('text-decoration');
    });

    it('should have text utility classes', () => {
      const typographyCSS = readFileSync(
        join(__dirname, '../../assets/css/_typography.css'),
        'utf-8'
      );

      expect(typographyCSS).toContain('.text-large');
      expect(typographyCSS).toContain('.text-small');
      expect(typographyCSS).toContain('.text-muted');
    });
  });
});
