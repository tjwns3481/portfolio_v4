// @TASK T1.1 - HTML 시맨틱 구조 테스트
// @SPEC docs/planning/03-user-flow.md#구조
// @TEST 시맨틱 태그 및 접근성 속성 검증

import { describe, it, expect, beforeAll } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

describe('HTML Semantic Structure', () => {
  let document;
  let dom;

  beforeAll(() => {
    const html = readFileSync(
      join(__dirname, '../../index.html'),
      'utf-8'
    );
    dom = new JSDOM(html);
    document = dom.window.document;
  });

  describe('Basic HTML Structure', () => {
    it('should have proper DOCTYPE declaration', () => {
      expect(dom.window.document.doctype).not.toBeNull();
      expect(dom.window.document.doctype.name).toBe('html');
    });

    it('should have html element with lang attribute', () => {
      const html = document.querySelector('html');
      expect(html).not.toBeNull();
      expect(html.getAttribute('lang')).toBeTruthy();
    });

    it('should have proper meta tags', () => {
      const charset = document.querySelector('meta[charset]');
      const viewport = document.querySelector('meta[name="viewport"]');

      expect(charset).not.toBeNull();
      expect(charset.getAttribute('charset')).toBe('UTF-8');
      expect(viewport).not.toBeNull();
    });
  });

  describe('SEO Meta Tags', () => {
    it('should have title tag', () => {
      const title = document.querySelector('title');
      expect(title).not.toBeNull();
      expect(title.textContent).toBeTruthy();
    });

    it('should have description meta tag', () => {
      const description = document.querySelector('meta[name="description"]');
      expect(description).not.toBeNull();
      expect(description.getAttribute('content')).toBeTruthy();
    });

    it('should have Open Graph meta tags', () => {
      const ogTitle = document.querySelector('meta[property="og:title"]');
      const ogDescription = document.querySelector('meta[property="og:description"]');
      const ogImage = document.querySelector('meta[property="og:image"]');
      const ogUrl = document.querySelector('meta[property="og:url"]');

      expect(ogTitle).not.toBeNull();
      expect(ogDescription).not.toBeNull();
      expect(ogImage).not.toBeNull();
      expect(ogUrl).not.toBeNull();
    });
  });

  describe('Semantic HTML Tags', () => {
    it('should have header element', () => {
      const header = document.querySelector('header');
      expect(header).not.toBeNull();
    });

    it('should have nav element with aria-label', () => {
      const nav = document.querySelector('nav');
      expect(nav).not.toBeNull();
      expect(nav.getAttribute('aria-label')).toBeTruthy();
    });

    it('should have main element', () => {
      const main = document.querySelector('main');
      expect(main).not.toBeNull();
    });

    it('should have footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).not.toBeNull();
    });
  });

  describe('Section Structure', () => {
    const sections = ['hero', 'about', 'skills', 'projects', 'contact'];

    sections.forEach(sectionId => {
      it(`should have #${sectionId} section`, () => {
        const section = document.querySelector(`#${sectionId}`);
        expect(section).not.toBeNull();
      });

      it(`#${sectionId} should be a section element`, () => {
        const section = document.querySelector(`#${sectionId}`);
        expect(section?.tagName.toLowerCase()).toBe('section');
      });

      it(`#${sectionId} should have aria-labelledby attribute`, () => {
        const section = document.querySelector(`#${sectionId}`);
        const ariaLabelledby = section?.getAttribute('aria-labelledby');
        const ariaLabel = section?.getAttribute('aria-label');

        // aria-labelledby 또는 aria-label 중 하나는 있어야 함
        expect(ariaLabelledby || ariaLabel).toBeTruthy();
      });
    });
  });

  describe('Accessibility Attributes', () => {
    it('should have skip navigation link', () => {
      const skipLink = document.querySelector('a[href="#main"]');
      expect(skipLink).not.toBeNull();
    });

    it('navigation links should have proper structure', () => {
      const navLinks = document.querySelectorAll('nav a');
      expect(navLinks.length).toBeGreaterThan(0);

      navLinks.forEach(link => {
        expect(link.getAttribute('href')).toBeTruthy();
        expect(link.textContent.trim()).toBeTruthy();
      });
    });

    it('should have proper heading hierarchy', () => {
      const h1 = document.querySelectorAll('h1');

      // 페이지에 h1이 정확히 1개 있어야 함
      expect(h1.length).toBe(1);
    });

    it('images should have alt attributes', () => {
      const images = document.querySelectorAll('img');

      images.forEach(img => {
        // alt 속성이 존재해야 함 (빈 문자열도 허용 - 장식 이미지의 경우)
        expect(img.hasAttribute('alt')).toBe(true);
      });
    });

    it('buttons should have proper type attribute', () => {
      const buttons = document.querySelectorAll('button');

      buttons.forEach(button => {
        const type = button.getAttribute('type');
        // type이 있으면 button, submit, reset 중 하나여야 함
        if (type) {
          expect(['button', 'submit', 'reset']).toContain(type);
        }
      });
    });
  });

  describe('Main Content Structure', () => {
    it('main element should have id="main"', () => {
      const main = document.querySelector('main#main');
      expect(main).not.toBeNull();
    });

    it('main should contain all section elements', () => {
      const main = document.querySelector('main');
      const sections = main?.querySelectorAll('section');

      expect(sections?.length).toBeGreaterThanOrEqual(5);
    });
  });

  describe('Contact Section', () => {
    it('email link should have proper mailto: href', () => {
      const emailLink = document.querySelector('a[href^="mailto:"]');
      expect(emailLink).not.toBeNull();
    });

    it('social links should have rel="noopener noreferrer" for external links', () => {
      const externalLinks = document.querySelectorAll('a[href^="http"]');

      externalLinks.forEach(link => {
        const rel = link.getAttribute('rel');
        if (rel) {
          expect(rel).toContain('noopener');
        }
      });
    });
  });
});
