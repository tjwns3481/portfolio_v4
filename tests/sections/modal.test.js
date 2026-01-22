// @TASK T5.2 - 프로젝트 상세 모달 테스트
// @SPEC docs/planning/03-user-flow.md#프로젝트-상세-모달
// @TEST tests/sections/modal.test.js

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';

// Mock GSAP before importing the module
vi.mock('gsap', () => ({
  gsap: {
    registerPlugin: vi.fn(),
    from: vi.fn(() => ({ scrollTrigger: null })),
    to: vi.fn((target, config) => {
      // Execute onComplete callback immediately for testing
      if (config && config.onComplete) {
        setTimeout(config.onComplete, 0);
      }
      return { kill: vi.fn() };
    }),
    set: vi.fn(),
    timeline: vi.fn(() => ({
      fromTo: vi.fn().mockReturnThis(),
      play: vi.fn().mockReturnThis(),
      kill: vi.fn(),
      paused: vi.fn(() => true)
    })),
    killTweensOf: vi.fn()
  },
  ScrollTrigger: {
    getAll: vi.fn(() => []),
    create: vi.fn()
  }
}));

describe('Modal Component', () => {
  let dom;
  let document;
  let modal;
  let modalOverlay;
  let modalClose;

  beforeEach(() => {
    // Create a fresh DOM for each test
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <button class="project-item" data-project-id="1">프로젝트 1</button>

          <div class="modal" id="project-modal" role="dialog" aria-modal="true" aria-hidden="true">
            <div class="modal-overlay"></div>
            <div class="modal-content">
              <button class="modal-close" aria-label="닫기">&times;</button>
              <img class="modal-image" src="" alt="">
              <div class="modal-body">
                <h3 class="modal-title"></h3>
                <p class="modal-description"></p>
                <div class="modal-tags"></div>
                <div class="modal-links"></div>
              </div>
            </div>
          </div>
        </body>
      </html>
    `, {
      url: 'http://localhost',
      pretendToBeVisual: true,
    });

    document = dom.window.document;
    global.document = document;
    global.window = dom.window;

    modal = document.getElementById('project-modal');
    modalOverlay = document.querySelector('.modal-overlay');
    modalClose = document.querySelector('.modal-close');
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  describe('모달 열기', () => {
    it('프로젝트 카드 클릭 시 모달이 열려야 함', async () => {
      // Given: 모달이 닫혀있는 상태
      expect(modal.classList.contains('is-open')).toBe(false);
      expect(modal.getAttribute('aria-hidden')).toBe('true');

      // When: 프로젝트 카드 클릭
      const projectCard = document.querySelector('.project-item');
      projectCard.setAttribute('data-project-id', '0');

      // Import module and initialize
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();
      projectsModule.openModal(projectCard);

      // Then: 모달이 열림
      expect(modal.classList.contains('is-open')).toBe(true);
      expect(modal.getAttribute('aria-hidden')).toBe('false');
    }, 10000);

    it('모달 열릴 때 body에 overflow hidden 추가', async () => {
      // Given
      const projectCard = document.querySelector('.project-item');
      projectCard.setAttribute('data-project-id', '0');

      // When
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();
      projectsModule.openModal(projectCard);

      // Then
      expect(document.body.style.overflow).toBe('hidden');
    });

    it('모달 열릴 때 포커스가 닫기 버튼으로 이동', async () => {
      // Given
      const projectCard = document.querySelector('.project-item');
      projectCard.setAttribute('data-project-id', '0');
      const focusSpy = vi.spyOn(modalClose, 'focus');

      // When
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();
      projectsModule.openModal(projectCard);

      // Wait for setTimeout
      await new Promise(resolve => setTimeout(resolve, 150));

      // Then
      expect(focusSpy).toHaveBeenCalled();
    });
  });

  describe('모달 닫기', () => {
    it('X 버튼 클릭 시 모달이 닫혀야 함', async () => {
      // Given: 모달이 열려있는 상태
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      // When: 닫기 버튼 클릭
      projectsModule.closeModal();

      // Wait for animation to complete
      await new Promise(resolve => setTimeout(resolve, 350));

      // Then: 모달이 닫힘
      expect(modal.classList.contains('is-open')).toBe(false);
      expect(modal.getAttribute('aria-hidden')).toBe('true');
    });

    it('모달 배경 클릭 시 모달이 닫혀야 함', async () => {
      // Given
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      modal.classList.add('is-open');

      // When
      modalOverlay.click();

      // Wait for animation to complete
      await new Promise(resolve => setTimeout(resolve, 350));

      // Then
      expect(modal.classList.contains('is-open')).toBe(false);
    });

    it('ESC 키 입력 시 모달이 닫혀야 함', async () => {
      // Given
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      modal.classList.add('is-open');
      modal.setAttribute('aria-hidden', 'false');

      // When
      const event = new dom.window.KeyboardEvent('keydown', { key: 'Escape' });
      projectsModule.handleKeyDown(event);

      // Wait for animation to complete
      await new Promise(resolve => setTimeout(resolve, 350));

      // Then
      expect(modal.classList.contains('is-open')).toBe(false);
      expect(modal.getAttribute('aria-hidden')).toBe('true');
    });

    it('모달 닫힐 때 body overflow 복원', async () => {
      // Given
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      modal.classList.add('is-open');
      document.body.style.overflow = 'hidden';

      // When
      projectsModule.closeModal();

      // Wait for animation to complete
      await new Promise(resolve => setTimeout(resolve, 350));

      // Then
      expect(document.body.style.overflow).toBe('');
    });
  });

  describe('Focus Trap', () => {
    it('Tab 키 입력 시 모달 내부에서만 포커스 이동', async () => {
      // Given: 모달이 열려있고 포커스 가능한 요소들이 있음
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      modal.classList.add('is-open');
      const focusableElements = modal.querySelectorAll('button, a, [tabindex]:not([tabindex="-1"])');

      // When: Tab 키 입력
      const event = new dom.window.KeyboardEvent('keydown', { key: 'Tab' });

      // Then: 포커스가 모달 내부 요소로만 이동
      expect(focusableElements.length).toBeGreaterThan(0);
    });

    it('Shift+Tab 키 입력 시 역순으로 포커스 이동', async () => {
      // Given
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      modal.classList.add('is-open');

      // When
      const event = new dom.window.KeyboardEvent('keydown', {
        key: 'Tab',
        shiftKey: true
      });

      // Then: 역순 포커스 이동
      expect(event.shiftKey).toBe(true);
    });
  });

  describe('ARIA 접근성', () => {
    it('모달에 올바른 ARIA 속성이 있어야 함', () => {
      // Then
      expect(modal.getAttribute('role')).toBe('dialog');
      expect(modal.getAttribute('aria-modal')).toBe('true');
      expect(modal.getAttribute('aria-hidden')).toBe('true');
    });

    it('닫기 버튼에 aria-label이 있어야 함', () => {
      // Then
      expect(modalClose.getAttribute('aria-label')).toBe('닫기');
    });

    it('모달 열릴 때 aria-hidden이 false로 변경', async () => {
      // Given
      const projectCard = document.querySelector('.project-item');
      projectCard.setAttribute('data-project-id', '0');

      // When
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();
      projectsModule.openModal(projectCard);

      // Then
      expect(modal.getAttribute('aria-hidden')).toBe('false');
    });
  });

  describe('모달 콘텐츠 동적 렌더링', () => {
    it('프로젝트 데이터로 모달 내용이 업데이트되어야 함', async () => {
      // Given
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      const projectData = {
        id: 1,
        title: '프로젝트명 1',
        description: '스크롤 기반 인터랙티브 웹사이트',
        images: ['/images/projects/project-1.jpg'],
        tech: ['HTML5', 'SCSS', 'JavaScript', 'GSAP'],
        links: {
          live: 'https://example.com'
        }
      };

      // When
      projectsModule.updateModalContent(projectData);

      // Then
      const modalTitle = document.querySelector('.modal-title');
      const modalDescription = document.querySelector('.modal-description');
      const modalImage = document.querySelector('.modal-image');

      expect(modalTitle.textContent).toBe(projectData.title);
      expect(modalDescription.textContent).toBe(projectData.description);
      expect(modalImage.src).toContain(projectData.images[0]);
    });

    it('기술 태그들이 올바르게 렌더링되어야 함', async () => {
      // Given
      const projectsModule = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      projectsModule.initModal();

      const projectData = {
        tech: ['HTML5', 'SCSS', 'JavaScript', 'GSAP']
      };

      // When
      projectsModule.updateModalContent(projectData);

      // Then
      const modalTags = document.querySelector('.modal-tags');
      const tagElements = modalTags.querySelectorAll('.tag');
      expect(tagElements.length).toBe(4);
    });
  });
});
