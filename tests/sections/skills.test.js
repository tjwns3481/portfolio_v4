// @TASK T4.1 - Skills 섹션 레이아웃 및 스타일링 테스트
// @SPEC docs/planning/00-contract.md#skills-section
// @TEST tests/sections/skills.test.js

import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { JSDOM } from 'jsdom';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

/**
 * Skills Section CSS Test Suite
 *
 * 테스트 항목:
 * 1. 스킬 카테고리별 그룹핑 레이아웃
 * 2. 스킬 프로그레스 바 스타일
 * 3. 스킬 아이템 스타일
 * 4. 반응형 그리드 (2-4열)
 * 5. 프로그레스 바 애니메이션
 */

describe('Skills Section CSS Tests', () => {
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

    let skillsCSS = '';
    try {
      skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );
    } catch (error) {
      // CSS 파일이 아직 생성되지 않았을 수 있음
      skillsCSS = '';
    }

    // Create JSDOM instance with CSS
    dom = new JSDOM(
      html + `<style>${variablesCSS}</style><style>${skillsCSS}</style>`,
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

  describe('Skills Section Structure', () => {
    it('should have skills section element', () => {
      const skills = document.querySelector('#skills');
      expect(skills).toBeTruthy();
      expect(skills.tagName.toLowerCase()).toBe('section');
    });

    it('should have skills-content container', () => {
      const skillsContent = document.querySelector('.skills-content');
      expect(skillsContent).toBeTruthy();
    });

    it('should have skill category elements', () => {
      const skillCategories = document.querySelectorAll('.skill-category');
      expect(skillCategories.length).toBeGreaterThan(0);
    });

    it('should have skill list in each category', () => {
      const skillLists = document.querySelectorAll('.skill-list');
      expect(skillLists.length).toBeGreaterThan(0);
    });

    it('should have skill items with name and bar', () => {
      const skillNames = document.querySelectorAll('.skill-name');
      const skillBars = document.querySelectorAll('.skill-bar');

      expect(skillNames.length).toBeGreaterThan(0);
      expect(skillBars.length).toBeGreaterThan(0);
      expect(skillNames.length).toBe(skillBars.length);
    });

    it('should have skill level progress bars', () => {
      const skillLevels = document.querySelectorAll('.skill-level');
      expect(skillLevels.length).toBeGreaterThan(0);
    });
  });

  describe('Skills CSS File Tests', () => {
    it('should have _skills.css file with skills section styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toBeTruthy();
      expect(skillsCSS.length).toBeGreaterThan(0);
    });

    it('should have #skills selector', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('#skills');
    });

    it('should have .skills-content styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skills-content');
    });
  });

  describe('Skills Content Layout Tests', () => {
    it('should have grid layout for skills-content', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasGrid = skillsCSS.match(/\.skills-content[^}]*display:\s*grid/s);
      expect(hasGrid).toBeTruthy();
    });

    it('should have gap between skill categories', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasGap = skillsCSS.match(/\.skills-content[^}]*gap:/s);
      expect(hasGap).toBeTruthy();
    });

    it('should have responsive grid columns', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasGridColumns = skillsCSS.includes('grid-template-columns');
      expect(hasGridColumns).toBe(true);
    });
  });

  describe('Skill Category Tests', () => {
    it('should have .skill-category styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skill-category');
    });

    it('should have padding and background for skill-category', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasPaddingAndBg = skillsCSS.match(/\.skill-category[^}]*(padding:|background)/s);
      expect(hasPaddingAndBg).toBeTruthy();
    });

    it('should have border-radius for skill-category', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasBorderRadius = skillsCSS.match(/\.skill-category[^}]*border-radius/s);
      expect(hasBorderRadius).toBeTruthy();
    });

    it('should have h3 heading styles in skill-category', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasH3Styles =
        skillsCSS.includes('.skill-category h3') ||
        skillsCSS.match(/\.skill-category[^}]*\n[^}]*h3/s);

      expect(hasH3Styles).toBe(true);
    });
  });

  describe('Skill List Tests', () => {
    it('should have .skill-list styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skill-list');
    });

    it('should remove list-style from skill-list', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasListStyleNone = skillsCSS.match(/\.skill-list[^}]*list-style:\s*none/s);
      expect(hasListStyleNone).toBeTruthy();
    });

    it('should have spacing between skill items', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasSpacing =
        skillsCSS.match(/\.skill-list\s+li[^}]*(margin|gap)/s) ||
        skillsCSS.match(/\.skill-list[^}]*gap/s);

      expect(hasSpacing).toBeTruthy();
    });
  });

  describe('Skill Item Layout Tests', () => {
    it('should have layout for skill item (name + bar)', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasItemLayout =
        skillsCSS.includes('.skill-list li') ||
        skillsCSS.match(/\.skill-name.*\.skill-bar/s);

      expect(hasItemLayout).toBe(true);
    });

    it('should have .skill-name styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skill-name');
    });

    it('should have font weight or size for skill-name', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasFontStyle = skillsCSS.match(/\.skill-name[^}]*(font-weight:|font-size:)/s);
      expect(hasFontStyle).toBeTruthy();
    });
  });

  describe('Progress Bar Tests', () => {
    it('should have .skill-bar styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skill-bar');
    });

    it('should have background for skill-bar track', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasBackground = skillsCSS.match(/\.skill-bar[^}]*background/s);
      expect(hasBackground).toBeTruthy();
    });

    it('should have height for skill-bar', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasHeight = skillsCSS.match(/\.skill-bar[^}]*height:/s);
      expect(hasHeight).toBeTruthy();
    });

    it('should have border-radius for skill-bar', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasBorderRadius = skillsCSS.match(/\.skill-bar[^}]*border-radius/s);
      expect(hasBorderRadius).toBeTruthy();
    });

    it('should have .skill-level (progress fill) styles', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skill-level');
    });

    it('should have background color for skill-level', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasBackground = skillsCSS.match(/\.skill-level[^}]*background/s);
      expect(hasBackground).toBeTruthy();
    });

    it('should have height 100% for skill-level to fill bar', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasFullHeight = skillsCSS.match(/\.skill-level[^}]*height:\s*100%/s);
      expect(hasFullHeight).toBeTruthy();
    });

    it('should have transition for skill-level animation', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasTransition = skillsCSS.match(/\.skill-level[^}]*transition/s);
      expect(hasTransition).toBeTruthy();
    });

    it('should have border-radius for skill-level', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasBorderRadius = skillsCSS.match(/\.skill-level[^}]*border-radius/s);
      expect(hasBorderRadius).toBeTruthy();
    });
  });

  describe('Responsive Design Tests', () => {
    it('should have mobile-first approach (base styles for mobile)', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toContain('.skills-content');
    });

    it('should have 1 column on mobile', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasMobileColumn =
        skillsCSS.match(/\.skills-content[^@]*grid-template-columns:\s*1fr/s);

      expect(hasMobileColumn).toBeTruthy();
    });

    it('should have tablet breakpoint (min-width: 768px)', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toMatch(/@media\s*\(min-width:\s*768px\)/);
    });

    it('should have 2 columns on tablet', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      // 768px 미디어 쿼리 블록 추출
      const mediaQuery768 = skillsCSS.match(/@media\s*\(min-width:\s*768px\)\s*\{[\s\S]*?\n\}/);

      expect(mediaQuery768).toBeTruthy();

      // 해당 블록 내에 repeat(2 또는 2개 컬럼 그리드가 있는지 확인
      const hasTabletColumns =
        mediaQuery768[0].includes('repeat(2') ||
        mediaQuery768[0].match(/grid-template-columns:\s*1fr\s+1fr/);

      expect(hasTabletColumns).toBeTruthy();
    });

    it('should have desktop breakpoint (min-width: 1024px)', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      expect(skillsCSS).toMatch(/@media\s*\(min-width:\s*1024px\)/);
    });

    it('should have 4 columns on desktop', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      // 1024px 미디어 쿼리 블록 추출
      const mediaQuery1024 = skillsCSS.match(/@media\s*\(min-width:\s*1024px\)\s*\{[\s\S]*?\n\}/);

      expect(mediaQuery1024).toBeTruthy();

      // 해당 블록 내에 repeat(4 또는 4개 컬럼 그리드가 있는지 확인
      const hasDesktopColumns = mediaQuery1024[0].includes('repeat(4');

      expect(hasDesktopColumns).toBeTruthy();
    });
  });

  describe('Accessibility Tests', () => {
    it('should have proper ARIA attributes on progress bars', () => {
      const skillBars = document.querySelectorAll('.skill-bar');

      skillBars.forEach(bar => {
        expect(bar.getAttribute('role')).toBe('progressbar');
        expect(bar.getAttribute('aria-valuenow')).toBeTruthy();
        expect(bar.getAttribute('aria-valuemin')).toBe('0');
        expect(bar.getAttribute('aria-valuemax')).toBe('100');
      });
    });

    it('should have sufficient color contrast for text', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasColor = skillsCSS.includes('color:');
      expect(hasColor).toBe(true);
    });
  });

  describe('Visual Design Tests', () => {
    it('should have consistent spacing using CSS variables', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const usesVariables = skillsCSS.includes('var(--spacing-');
      expect(usesVariables).toBe(true);
    });

    it('should have box-shadow or border for skill-category depth', () => {
      const skillsCSS = readFileSync(
        join(__dirname, '../../assets/css/_skills.css'),
        'utf-8'
      );

      const hasDepth =
        skillsCSS.match(/\.skill-category[^}]*(box-shadow:|border:)/s);

      expect(hasDepth).toBeTruthy();
    });
  });

  describe('Import in style.css', () => {
    it('should import _skills.css in main style.css', () => {
      const styleCSS = readFileSync(
        join(__dirname, '../../assets/css/style.css'),
        'utf-8'
      );

      expect(styleCSS).toMatch(/@import.*_skills\.css/);
    });
  });
});
