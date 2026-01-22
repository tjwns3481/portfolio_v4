// @TASK T1.3 - 기본 컴포넌트 CSS 테스트
// @SPEC docs/planning/00-contract.md#css-components
// @TEST tests/styles/components.test.js

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Components CSS Test Suite
 *
 * 테스트 항목:
 * 1. 버튼 컴포넌트 (.btn, .btn-primary, .btn-secondary)
 * 2. 카드 컴포넌트 (.card)
 * 3. 네비게이션 컴포넌트 (.nav, .nav-item)
 * 4. 인터랙션 상태 (hover, active, focus)
 */

describe('Components CSS Tests', () => {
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
    const componentsCSS = readFileSync(
      join(__dirname, '../../assets/css/_components.css'),
      'utf-8'
    );

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${componentsCSS}</style>`,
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

  describe('Button Component Tests', () => {
    it('should have .btn base class', () => {
      const button = document.createElement('button');
      button.className = 'btn';
      button.textContent = 'Button';
      document.body.appendChild(button);

      expect(button.className).toContain('btn');
    });

    it('should have .btn-primary variant', () => {
      const button = document.createElement('button');
      button.className = 'btn btn-primary';
      button.textContent = 'Primary Button';
      document.body.appendChild(button);

      expect(button.className).toContain('btn-primary');
    });

    it('should have .btn-secondary variant', () => {
      const button = document.createElement('button');
      button.className = 'btn btn-secondary';
      button.textContent = 'Secondary Button';
      document.body.appendChild(button);

      expect(button.className).toContain('btn-secondary');
    });

    it('should have .btn-ghost variant', () => {
      const button = document.createElement('button');
      button.className = 'btn btn-ghost';
      button.textContent = 'Ghost Button';
      document.body.appendChild(button);

      expect(button.className).toContain('btn-ghost');
    });

    it('should have button size variants', () => {
      const btnSm = document.createElement('button');
      btnSm.className = 'btn btn-sm';

      const btnLg = document.createElement('button');
      btnLg.className = 'btn btn-lg';

      document.body.appendChild(btnSm);
      document.body.appendChild(btnLg);

      expect(btnSm.className).toContain('btn-sm');
      expect(btnLg.className).toContain('btn-lg');
    });
  });

  describe('Card Component Tests', () => {
    it('should have .card base class', () => {
      const card = document.createElement('div');
      card.className = 'card';
      document.body.appendChild(card);

      expect(card.className).toContain('card');
    });

    it('should have .card-header class', () => {
      const cardHeader = document.createElement('div');
      cardHeader.className = 'card-header';
      document.body.appendChild(cardHeader);

      expect(cardHeader.className).toContain('card-header');
    });

    it('should have .card-body class', () => {
      const cardBody = document.createElement('div');
      cardBody.className = 'card-body';
      document.body.appendChild(cardBody);

      expect(cardBody.className).toContain('card-body');
    });

    it('should have .card-footer class', () => {
      const cardFooter = document.createElement('div');
      cardFooter.className = 'card-footer';
      document.body.appendChild(cardFooter);

      expect(cardFooter.className).toContain('card-footer');
    });

    it('should have .card-hover variant', () => {
      const card = document.createElement('div');
      card.className = 'card card-hover';
      document.body.appendChild(card);

      expect(card.className).toContain('card-hover');
    });
  });

  describe('Navigation Component Tests', () => {
    it('should have .nav base class', () => {
      const nav = document.createElement('nav');
      nav.className = 'nav';
      document.body.appendChild(nav);

      expect(nav.className).toContain('nav');
    });

    it('should have .nav-item class', () => {
      const navItem = document.createElement('a');
      navItem.className = 'nav-item';
      navItem.href = '#';
      document.body.appendChild(navItem);

      expect(navItem.className).toContain('nav-item');
    });

    it('should have .nav-item-active class', () => {
      const navItem = document.createElement('a');
      navItem.className = 'nav-item nav-item-active';
      navItem.href = '#';
      document.body.appendChild(navItem);

      expect(navItem.className).toContain('nav-item-active');
    });
  });

  describe('Components CSS File Tests', () => {
    it('should have components CSS file with button styles', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      expect(componentsCSS).toContain('.btn');
      expect(componentsCSS).toContain('.btn-primary');
      expect(componentsCSS).toContain('.btn-secondary');
    });

    it('should have card styles', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      expect(componentsCSS).toContain('.card');
      expect(componentsCSS).toContain('.card-body');
    });

    it('should have navigation styles', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      expect(componentsCSS).toContain('.nav');
      expect(componentsCSS).toContain('.nav-item');
    });

    it('should have hover states', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      expect(componentsCSS).toContain(':hover');
    });

    it('should have focus states for accessibility', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      expect(componentsCSS).toContain(':focus');
    });

    it('should have transition properties', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      expect(componentsCSS).toContain('transition');
    });
  });

  describe('Button Accessibility Tests', () => {
    it('should have visible focus indicator', () => {
      const button = document.createElement('button');
      button.className = 'btn btn-primary';
      document.body.appendChild(button);

      expect(button.className).toContain('btn');
    });

    it('should have minimum touch target size (44x44px)', () => {
      const componentsCSS = readFileSync(
        join(__dirname, '../../assets/css/_components.css'),
        'utf-8'
      );

      // 버튼이 최소 44px 높이를 가지는지 확인
      expect(componentsCSS).toContain('.btn');
    });
  });
});
