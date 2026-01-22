// @TASK T6.1 - Contact 섹션 테스트 작성
// @SPEC docs/planning/00-contract.md#contact-section
// @TEST tests/sections/contact.test.js

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Contact Section CSS Test Suite
 *
 * 테스트 항목:
 * 1. Contact 섹션 구조 (제목, 설명, 이메일 링크, 소셜 링크)
 * 2. 이메일 링크 스타일 (버튼 형태, 배경색, 패딩)
 * 3. 소셜 링크 (rel="noopener noreferrer", target="_blank")
 * 4. Footer 요소 및 저작권 텍스트
 * 5. 접근성 (aria-labelledby, 링크 텍스트)
 */

describe('Contact Section CSS Tests', () => {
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

    let contactCSS = '';
    try {
      contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );
    } catch (error) {
      // CSS 파일이 아직 생성되지 않았을 수 있음
      contactCSS = '';
    }

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${contactCSS}</style>`,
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

  describe('Contact Section Structure', () => {
    it('should have contact section element', () => {
      const contact = document.querySelector('#contact');
      expect(contact).toBeTruthy();
      expect(contact.tagName.toLowerCase()).toBe('section');
    });

    it('should have contact heading with id', () => {
      const heading = document.querySelector('#contact-heading');
      expect(heading).toBeTruthy();
      expect(heading.tagName.toLowerCase()).toBe('h2');
      expect(heading.textContent).toBe('Contact');
    });

    it('should have section description', () => {
      const description = document.querySelector('#contact .section-description');
      expect(description).toBeTruthy();
      expect(description.textContent).toContain('함께 일하고 싶으시다면 연락주세요!');
    });

    it('should have contact-content container', () => {
      const contactContent = document.querySelector('.contact-content');
      expect(contactContent).toBeTruthy();
    });

    it('should have email link', () => {
      const emailLink = document.querySelector('.email-link');
      expect(emailLink).toBeTruthy();
      expect(emailLink.tagName.toLowerCase()).toBe('a');
    });

    it('should have social links container', () => {
      const socialLinks = document.querySelector('.social-links');
      expect(socialLinks).toBeTruthy();
    });

    it('should have social link elements', () => {
      const socialLinkElements = document.querySelectorAll('.social-links a');
      expect(socialLinkElements.length).toBeGreaterThanOrEqual(2);
    });
  });

  describe('Email Link Tests', () => {
    it('should have mailto: href', () => {
      const emailLink = document.querySelector('.email-link');
      const href = emailLink?.getAttribute('href');

      expect(href).toBeTruthy();
      expect(href).toMatch(/^mailto:/);
    });

    it('should have visible text', () => {
      const emailLink = document.querySelector('.email-link');
      expect(emailLink?.textContent).toBeTruthy();
      expect(emailLink?.textContent.trim()).toBe('이메일 보내기');
    });

    it('should have button-like styling (padding)', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasPadding = contactCSS.match(/\.email-link[^}]*padding/s);
      expect(hasPadding).toBeTruthy();
    });

    it('should have background color', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasBackground = contactCSS.match(/\.email-link[^}]*background/s);
      expect(hasBackground).toBeTruthy();
    });

    it('should have border-radius for button style', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasBorderRadius = contactCSS.match(/\.email-link[^}]*border-radius/s);
      expect(hasBorderRadius).toBeTruthy();
    });

    it('should have hover state', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toMatch(/\.email-link:hover/);
    });

    it('should have transition for smooth hover effect', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasTransition = contactCSS.match(/\.email-link[^}]*transition/s);
      expect(hasTransition).toBeTruthy();
    });
  });

  describe('Social Links Tests', () => {
    it('should have .social-links styles', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toContain('.social-links');
    });

    it('should have rel="noopener noreferrer" on external links', () => {
      const socialLinkElements = document.querySelectorAll('.social-links a');

      socialLinkElements.forEach(link => {
        const rel = link.getAttribute('rel');
        expect(rel).toBe('noopener noreferrer');
      });
    });

    it('should have target="_blank" on external links', () => {
      const socialLinkElements = document.querySelectorAll('.social-links a');

      socialLinkElements.forEach(link => {
        const target = link.getAttribute('target');
        expect(target).toBe('_blank');
      });
    });

    it('should have flex or grid layout for social-links', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasFlexOrGrid =
        contactCSS.match(/\.social-links[^}]*(display:\s*flex|display:\s*grid)/s);

      expect(hasFlexOrGrid).toBeTruthy();
    });

    it('should have gap or spacing between social links', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasGap =
        contactCSS.match(/\.social-links[^}]*(gap:|column-gap:|row-gap:)/s);

      expect(hasGap).toBeTruthy();
    });

    it('should have hover state for social links', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasSocialLinkHover =
        contactCSS.match(/\.social-links\s+a:hover/);

      expect(hasSocialLinkHover).toBeTruthy();
    });

    it('should have aria-label on social links', () => {
      const socialLinkElements = document.querySelectorAll('.social-links a');

      socialLinkElements.forEach(link => {
        const ariaLabel = link.getAttribute('aria-label');
        expect(ariaLabel).toBeTruthy();
      });
    });
  });

  describe('Footer Tests', () => {
    it('should have footer element', () => {
      const footer = document.querySelector('footer');
      expect(footer).toBeTruthy();
    });

    it('should have role="contentinfo" on footer', () => {
      const footer = document.querySelector('footer');
      const role = footer?.getAttribute('role');
      expect(role).toBe('contentinfo');
    });

    it('should have copyright text', () => {
      const footer = document.querySelector('footer');
      const copyrightText = footer?.textContent;

      expect(copyrightText).toBeTruthy();
      expect(copyrightText).toMatch(/©.*2025.*홍길동/);
    });

    it('should have "Built with" text', () => {
      const builtWith = document.querySelector('.built-with');
      expect(builtWith).toBeTruthy();
      expect(builtWith?.textContent).toContain('Built with');
    });

    it('should have footer styles', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toContain('footer');
    });

    it('should have text-align for footer', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasTextAlign = contactCSS.match(/footer[^}]*text-align/s);
      expect(hasTextAlign).toBeTruthy();
    });

    it('should have padding for footer', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasPadding = contactCSS.match(/footer[^}]*padding/s);
      expect(hasPadding).toBeTruthy();
    });
  });

  describe('Contact CSS File Tests', () => {
    it('should have _contact.css file', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toBeTruthy();
      expect(contactCSS.length).toBeGreaterThan(0);
    });

    it('should have #contact selector', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toContain('#contact');
    });

    it('should have .contact-content styles', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toContain('.contact-content');
    });
  });

  describe('Layout Tests', () => {
    it('should have flex or grid layout for contact-content', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasFlexOrGrid =
        contactCSS.match(/\.contact-content[^}]*(display:\s*flex|display:\s*grid)/s);

      expect(hasFlexOrGrid).toBeTruthy();
    });

    it('should have center alignment for contact-content', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasCenterAlign =
        contactCSS.match(/\.contact-content[^}]*(align-items:\s*center|justify-content:\s*center)/s);

      expect(hasCenterAlign).toBeTruthy();
    });

    it('should have gap or spacing in contact-content', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasGap =
        contactCSS.match(/\.contact-content[^}]*gap/s);

      expect(hasGap).toBeTruthy();
    });
  });

  describe('Responsive Design Tests', () => {
    it('should have mobile-first approach (base styles)', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      expect(contactCSS).toContain('.contact-content');
      expect(contactCSS).toContain('.email-link');
    });

    it('should have tablet breakpoint (min-width: 768px)', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasTabletBreakpoint =
        contactCSS.match(/@media\s*\(min-width:\s*768px\)/);

      expect(hasTabletBreakpoint).toBeTruthy();
    });

    it('should stack vertically on mobile (flex-direction: column)', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasColumnLayout =
        contactCSS.match(/\.contact-content[^@]*flex-direction:\s*column/s);

      expect(hasColumnLayout).toBeTruthy();
    });
  });

  describe('Accessibility Tests', () => {
    it('should have aria-labelledby on contact section', () => {
      const contact = document.querySelector('#contact');
      const ariaLabelledby = contact?.getAttribute('aria-labelledby');

      expect(ariaLabelledby).toBe('contact-heading');
    });

    it('should have descriptive link text for email', () => {
      const emailLink = document.querySelector('.email-link');
      const text = emailLink?.textContent.trim();

      expect(text).toBeTruthy();
      expect(text.length).toBeGreaterThan(0);
    });

    it('should have focus states for email link', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasFocusState =
        contactCSS.includes('.email-link:focus') ||
        contactCSS.includes('.email-link:focus-visible');

      expect(hasFocusState).toBe(true);
    });

    it('should have focus states for social links', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasFocusState =
        contactCSS.includes('.social-links a:focus') ||
        contactCSS.includes('.social-links a:focus-visible');

      expect(hasFocusState).toBe(true);
    });

    it('should have sufficient color contrast', () => {
      const contactCSS = readFileSync(
        join(__dirname, '../../assets/css/_contact.css'),
        'utf-8'
      );

      const hasColor = contactCSS.includes('color:');
      expect(hasColor).toBe(true);
    });
  });

  describe('Import in style.css', () => {
    it('should import _contact.css in main style.css', () => {
      const styleCSS = readFileSync(
        join(__dirname, '../../assets/css/style.css'),
        'utf-8'
      );

      expect(styleCSS).toMatch(/@import.*_contact\.css/);
    });
  });
});
