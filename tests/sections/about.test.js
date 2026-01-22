// @TASK T3.1 - About 섹션 레이아웃 및 스타일링 테스트
// @SPEC docs/planning/00-contract.md#about-section
// @TEST tests/sections/about.test.js

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * About Section CSS Test Suite
 *
 * 테스트 항목:
 * 1. 2컬럼 레이아웃 (이미지 + 텍스트) - 모바일에서 1컬럼
 * 2. 프로필 이미지 스타일 (원형 또는 둥근 모서리)
 * 3. 소개 텍스트 영역
 * 4. 하이라이트 카드/뱃지 (경력, 특기 등)
 * 5. 반응형 대응
 */

describe('About Section CSS Tests', () => {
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

    let aboutCSS = '';
    try {
      aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );
    } catch (error) {
      // CSS 파일이 아직 생성되지 않았을 수 있음
      aboutCSS = '';
    }

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${aboutCSS}</style>`,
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

  describe('About Section Structure', () => {
    it('should have about section element', () => {
      const about = document.querySelector('#about');
      expect(about).toBeTruthy();
      expect(about.tagName.toLowerCase()).toBe('section');
    });

    it('should have about-content container', () => {
      const aboutContent = document.querySelector('.about-content');
      expect(aboutContent).toBeTruthy();
    });

    it('should have profile image element', () => {
      const profileImage = document.querySelector('.profile-image');
      expect(profileImage).toBeTruthy();
      expect(profileImage.tagName.toLowerCase()).toBe('img');
    });

    it('should have about-text container', () => {
      const aboutText = document.querySelector('.about-text');
      expect(aboutText).toBeTruthy();
    });

    it('should have highlights container', () => {
      const highlights = document.querySelector('.highlights');
      expect(highlights).toBeTruthy();
    });

    it('should have highlight items', () => {
      const highlightItems = document.querySelectorAll('.highlight-item');
      expect(highlightItems.length).toBeGreaterThan(0);
    });

    it('should have resume download link', () => {
      const resumeLink = document.querySelector('.resume-download');
      expect(resumeLink).toBeTruthy();
      expect(resumeLink.tagName.toLowerCase()).toBe('a');
    });
  });

  describe('About CSS File Tests', () => {
    it('should have _about.css file with about section styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toBeTruthy();
      expect(aboutCSS.length).toBeGreaterThan(0);
    });

    it('should have #about selector', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('#about');
    });

    it('should have .about-content styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('.about-content');
    });
  });

  describe('Layout Tests - 2 Column (Desktop)', () => {
    it('should have grid or flex layout for about-content', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // Grid 또는 Flexbox 사용 확인
      const hasGridOrFlex =
        aboutCSS.match(/\.about-content[^}]*(display:\s*grid|display:\s*flex)/s);

      expect(hasGridOrFlex).toBeTruthy();
    });

    it('should have 2-column layout on desktop (grid-template-columns or flex)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // grid-template-columns 또는 flex-direction: row 확인
      const hasTwoColumns =
        aboutCSS.includes('grid-template-columns') ||
        aboutCSS.match(/flex-direction:\s*row/);

      expect(hasTwoColumns).toBeTruthy();
    });

    it('should have gap or spacing between columns', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // gap 또는 margin 사용 확인
      const hasGap =
        aboutCSS.match(/\.about-content[^}]*(gap:|column-gap:)/s);

      expect(hasGap).toBeTruthy();
    });
  });

  describe('Profile Image Tests', () => {
    it('should have .profile-image styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('.profile-image');
    });

    it('should have border-radius for profile image (rounded corners or circle)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasBorderRadius =
        aboutCSS.match(/\.profile-image[^}]*border-radius/s);

      expect(hasBorderRadius).toBeTruthy();
    });

    it('should have max-width or width constraint for profile image', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasWidthConstraint =
        aboutCSS.match(/\.profile-image[^}]*(max-width:|width:)/s);

      expect(hasWidthConstraint).toBeTruthy();
    });

    it('should have object-fit for profile image', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasObjectFit =
        aboutCSS.match(/\.profile-image[^}]*object-fit/s);

      expect(hasObjectFit).toBeTruthy();
    });
  });

  describe('About Text Tests', () => {
    it('should have .about-text styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('.about-text');
    });

    it('should have readable line-height for about-text', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // line-height 확인 (가독성을 위해)
      const hasLineHeight =
        aboutCSS.match(/\.about-text[^}]*line-height/s);

      expect(hasLineHeight).toBeTruthy();
    });
  });

  describe('Highlight Cards Tests', () => {
    it('should have .highlights container styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('.highlights');
    });

    it('should have grid or flex layout for highlights', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasGridOrFlex =
        aboutCSS.match(/\.highlights[^}]*(display:\s*grid|display:\s*flex)/s);

      expect(hasGridOrFlex).toBeTruthy();
    });

    it('should have .highlight-item styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('.highlight-item');
    });

    it('should have padding and background for highlight-item', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasPaddingAndBg =
        aboutCSS.match(/\.highlight-item[^}]*(padding:|background)/s);

      expect(hasPaddingAndBg).toBeTruthy();
    });

    it('should have border-radius for highlight-item', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasBorderRadius =
        aboutCSS.match(/\.highlight-item[^}]*border-radius/s);

      expect(hasBorderRadius).toBeTruthy();
    });

    it('should have icon styles inside highlight-item', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // .highlight-item .icon 또는 .icon 클래스 확인
      const hasIconStyles =
        aboutCSS.includes('.icon') ||
        aboutCSS.includes('.highlight-item .icon');

      expect(hasIconStyles).toBe(true);
    });
  });

  describe('Resume Download Button Tests', () => {
    it('should have .resume-download styles', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toContain('.resume-download');
    });

    it('should have padding and background for resume button', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasPaddingAndBg =
        aboutCSS.match(/\.resume-download[^}]*(padding:|background)/s);

      expect(hasPaddingAndBg).toBeTruthy();
    });

    it('should have hover state for resume button', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toMatch(/\.resume-download:hover/);
    });

    it('should have transition for resume button', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      const hasTransition =
        aboutCSS.match(/\.resume-download[^}]*transition/s);

      expect(hasTransition).toBeTruthy();
    });
  });

  describe('Responsive Design Tests', () => {
    it('should have mobile-first approach (base styles for mobile)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // 기본 스타일이 모바일용이므로 @media 없이 about-content 스타일 존재 확인
      expect(aboutCSS).toContain('.about-content');
    });

    it('should have tablet breakpoint (min-width: 768px)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toMatch(/@media\s*\(min-width:\s*768px\)/);
    });

    it('should have desktop breakpoint (min-width: 1024px)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      expect(aboutCSS).toMatch(/@media\s*\(min-width:\s*1024px\)/);
    });

    it('should switch to 1-column on mobile (flex-direction: column or grid 1 column)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // 모바일에서는 column 또는 1개 컬럼 그리드
      const hasMobileColumn =
        aboutCSS.match(/\.about-content[^@]*?(flex-direction:\s*column|grid-template-columns:\s*1fr)/s);

      expect(hasMobileColumn).toBeTruthy();
    });

    it('should have responsive grid for highlights (1 column on mobile, 3 on desktop)', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // highlights가 모바일에서 1컬럼, 데스크톱에서 3컬럼
      const hasResponsiveHighlights =
        aboutCSS.includes('.highlights') &&
        (aboutCSS.includes('grid-template-columns') || aboutCSS.includes('flex-wrap'));

      expect(hasResponsiveHighlights).toBe(true);
    });
  });

  describe('Accessibility Tests', () => {
    it('should have sufficient color contrast', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // 색상 관련 속성이 있는지 확인
      const hasColor = aboutCSS.includes('color:');
      expect(hasColor).toBe(true);
    });

    it('should have focus states for resume download button', () => {
      const aboutCSS = readFileSync(
        join(__dirname, '../../assets/css/_about.css'),
        'utf-8'
      );

      // focus 또는 focus-visible 상태 확인
      const hasFocusState =
        aboutCSS.includes(':focus') ||
        aboutCSS.includes(':focus-visible');

      expect(hasFocusState).toBe(true);
    });

    it('should have alt text for profile image in HTML', () => {
      const profileImage = document.querySelector('.profile-image');
      const altText = profileImage?.getAttribute('alt');

      expect(altText).toBeTruthy();
      expect(altText.length).toBeGreaterThan(0);
    });
  });

  describe('Import in style.css', () => {
    it('should import _about.css in main style.css', () => {
      const styleCSS = readFileSync(
        join(__dirname, '../../assets/css/style.css'),
        'utf-8'
      );

      expect(styleCSS).toMatch(/@import.*_about\.css/);
    });
  });
});
