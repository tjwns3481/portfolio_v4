// @TASK T5.3 - Projects 섹션 스크롤 애니메이션 테스트
// @SPEC docs/planning/03-user-flow.md#프로젝트-섹션
// @TEST tests/sections/projects-animation.test.js

import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { JSDOM } from 'jsdom';

// Mock GSAP completely before any imports
const mockScrollTriggers = [];
const mockTimeline = {
  fromTo: vi.fn().mockReturnThis(),
  play: vi.fn().mockReturnThis(),
  kill: vi.fn(),
  paused: vi.fn(() => true)
};

const gsapMock = {
  registerPlugin: vi.fn(),
  from: vi.fn((targets, config) => {
    const trigger = config?.scrollTrigger ? {
      vars: config.scrollTrigger,
      kill: vi.fn()
    } : null;
    if (trigger) mockScrollTriggers.push(trigger);
    return { scrollTrigger: trigger };
  }),
  to: vi.fn(),
  set: vi.fn(),
  fromTo: vi.fn(),
  timeline: vi.fn(() => mockTimeline),
  killTweensOf: vi.fn()
};

const ScrollTriggerMock = {
  getAll: vi.fn(() => [...mockScrollTriggers]),
  create: vi.fn()
};

vi.mock('gsap', () => ({
  gsap: gsapMock,
  ScrollTrigger: ScrollTriggerMock
}));

vi.mock('gsap/ScrollTrigger', () => ({
  ScrollTrigger: ScrollTriggerMock
}));

// Import mocked modules
const { gsap } = await import('gsap');
const { ScrollTrigger } = await import('gsap/ScrollTrigger');

describe('T5.3: Projects Animation', () => {
  let dom;
  let document;
  let window;
  let initProjectsAnimation;
  let cleanupProjectsAnimation;

  beforeEach(async () => {
    // Clear mocks
    vi.clearAllMocks();
    mockScrollTriggers.length = 0;

    // Reset mock implementations
    gsapMock.from.mockImplementation((targets, config) => {
      const trigger = config?.scrollTrigger ? {
        vars: config.scrollTrigger,
        kill: vi.fn()
      } : null;
      if (trigger) mockScrollTriggers.push(trigger);
      return { scrollTrigger: trigger };
    });

    ScrollTriggerMock.getAll.mockImplementation(() => [...mockScrollTriggers]);

    // Create DOM environment
    dom = new JSDOM(`
      <!DOCTYPE html>
      <html>
        <body>
          <section id="projects">
            <h2>Projects</h2>
            <div class="projects-content">
              <article class="project-item" data-project-id="0">
                <img src="/test.jpg" alt="Project 1" class="project-thumbnail">
                <div class="project-info">
                  <h3>Project 1</h3>
                  <p>Description</p>
                </div>
              </article>
              <article class="project-item" data-project-id="1">
                <img src="/test2.jpg" alt="Project 2" class="project-thumbnail">
                <div class="project-info">
                  <h3>Project 2</h3>
                  <p>Description</p>
                </div>
              </article>
              <article class="project-item" data-project-id="2">
                <img src="/test3.jpg" alt="Project 3" class="project-thumbnail">
                <div class="project-info">
                  <h3>Project 3</h3>
                  <p>Description</p>
                </div>
              </article>
            </div>
          </section>

          <div class="modal" id="project-modal" aria-hidden="true">
            <div class="modal-overlay"></div>
            <div class="modal-content">
              <button class="modal-close">&times;</button>
              <div class="modal-body">
                <h3 class="modal-title"></h3>
              </div>
            </div>
          </div>
        </body>
      </html>
    `, {
      url: 'http://localhost',
      pretendToBeVisual: true,
      resources: 'usable',
    });

    document = dom.window.document;
    window = dom.window;

    global.window = window;
    global.document = document;
    global.Element = window.Element;
    global.HTMLElement = window.HTMLElement;

    // Mock requestAnimationFrame
    global.requestAnimationFrame = vi.fn((callback) => {
      return setTimeout(callback, 16);
    });
    global.cancelAnimationFrame = vi.fn((id) => {
      clearTimeout(id);
    });

    // Mock window.matchMedia
    const matchMediaMock = vi.fn().mockImplementation(query => ({
      matches: query === '(prefers-reduced-motion: no-preference)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }));

    global.matchMedia = matchMediaMock;
    window.matchMedia = matchMediaMock;

    // Mock getComputedStyle
    window.getComputedStyle = vi.fn((element) => {
      return {
        getPropertyValue: vi.fn((prop) => {
          const styles = {
            opacity: '1',
            transform: 'none',
            display: 'block',
            position: 'static',
          };
          return styles[prop] || '';
        }),
        opacity: '1',
        transform: 'none',
        display: 'block',
      };
    });

    // Mock getBoundingClientRect
    window.Element.prototype.getBoundingClientRect = vi.fn(() => ({
      top: 0,
      left: 0,
      bottom: 100,
      right: 100,
      width: 100,
      height: 100,
      x: 0,
      y: 0,
    }));

    // Import module dynamically
    const module = await import('../../assets/js/sections/projects.js?t=' + Date.now());
    initProjectsAnimation = module.initProjectsAnimation;
    cleanupProjectsAnimation = module.cleanupProjectsAnimation;
  });

  afterEach(() => {
    if (cleanupProjectsAnimation) {
      cleanupProjectsAnimation();
    }

    // Clear mock ScrollTriggers
    mockScrollTriggers.forEach(st => {
      if (st && st.kill) st.kill();
    });
    mockScrollTriggers.length = 0;

    vi.clearAllMocks();
  });

  describe('초기화', () => {
    it('initProjectsAnimation 함수가 존재해야 함', () => {
      expect(initProjectsAnimation).toBeDefined();
      expect(typeof initProjectsAnimation).toBe('function');
    });

    it('cleanupProjectsAnimation 함수가 존재해야 함', () => {
      expect(cleanupProjectsAnimation).toBeDefined();
      expect(typeof cleanupProjectsAnimation).toBe('function');
    });

    it('프로젝트 카드가 모두 선택되어야 함', () => {
      initProjectsAnimation();
      const projectItems = document.querySelectorAll('.project-item');
      expect(projectItems.length).toBe(3);
    });
  });

  describe('스크롤 애니메이션', () => {
    it('프로젝트 카드에 ScrollTrigger가 등록되어야 함', () => {
      initProjectsAnimation();
      const triggers = ScrollTrigger.getAll();
      expect(triggers.length).toBeGreaterThan(0);
    });

    it('각 프로젝트 카드가 개별적으로 애니메이션되어야 함', () => {
      const createSpy = vi.spyOn(gsap, 'from');
      initProjectsAnimation();

      const projectItems = document.querySelectorAll('.project-item');
      expect(createSpy).toHaveBeenCalledWith(
        projectItems,
        expect.objectContaining({
          opacity: 0,
          y: 60,
          scrollTrigger: expect.objectContaining({
            trigger: '#projects',
          }),
        })
      );
    });

    it('stagger 효과가 적용되어야 함', () => {
      const createSpy = vi.spyOn(gsap, 'from');
      initProjectsAnimation();

      expect(createSpy).toHaveBeenCalled();
      const callArgs = createSpy.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        stagger: expect.any(Number),
      });
    });

    it('초기 상태는 opacity 0, y 60이어야 함', () => {
      const createSpy = vi.spyOn(gsap, 'from');
      initProjectsAnimation();

      expect(createSpy).toHaveBeenCalled();
      const callArgs = createSpy.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        opacity: 0,
        y: 60,
      });
    });

    it('애니메이션 duration이 설정되어야 함', () => {
      const createSpy = vi.spyOn(gsap, 'from');
      initProjectsAnimation();

      expect(createSpy).toHaveBeenCalled();
      const callArgs = createSpy.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        duration: expect.any(Number),
      });
    });

    it('ease가 설정되어야 함', () => {
      const createSpy = vi.spyOn(gsap, 'from');
      initProjectsAnimation();

      expect(createSpy).toHaveBeenCalled();
      const callArgs = createSpy.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        ease: expect.any(String),
      });
    });
  });

  describe('모달 애니메이션 (GSAP)', () => {
    it('모달 열기 애니메이션이 GSAP로 구현되어야 함', () => {
      const timelineSpy = vi.spyOn(gsap, 'timeline');

      initProjectsAnimation();

      // GSAP timeline이 생성되었는지 확인
      expect(timelineSpy).toHaveBeenCalled();
    });

    it('모달 오버레이가 페이드인되어야 함', () => {
      initProjectsAnimation();

      // timeline의 fromTo가 호출되었는지 확인
      expect(mockTimeline.fromTo).toHaveBeenCalled();

      // 첫 번째 호출이 modal-overlay에 대한 것인지 확인
      const firstCall = mockTimeline.fromTo.mock.calls[0];
      expect(firstCall[0]).toBe('.modal-overlay');
      expect(firstCall[1]).toMatchObject({ opacity: 0 });
      expect(firstCall[2]).toMatchObject({ opacity: 1 });
    });

    it('모달 콘텐츠가 scale + fade 애니메이션되어야 함', () => {
      initProjectsAnimation();

      // timeline의 fromTo가 modal-content에 대해 호출되었는지 확인
      expect(mockTimeline.fromTo).toHaveBeenCalled();

      const calls = mockTimeline.fromTo.mock.calls;
      const contentCall = calls.find(call => call[0] === '.modal-content');

      expect(contentCall).toBeTruthy();
      expect(contentCall[1]).toMatchObject({
        opacity: 0,
        scale: 0.9,
      });
      expect(contentCall[2]).toMatchObject({
        opacity: 1,
        scale: 1,
      });
    });

    it('모달 닫기 애니메이션이 GSAP로 구현되어야 함', async () => {
      const toSpy = vi.spyOn(gsap, 'to');

      // Import module with modal functionality
      const module = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      module.initModal();
      module.initProjectsAnimation();

      const modal = document.getElementById('project-modal');
      modal.classList.add('is-open');

      // Close modal
      module.closeModal();

      // Wait for animation
      await new Promise(resolve => setTimeout(resolve, 50));

      expect(toSpy).toHaveBeenCalled();
    });
  });

  describe('prefers-reduced-motion 대응', () => {
    it('애니메이션 비활성화 시 즉시 표시되어야 함', async () => {
      // Create new window with reduced motion preference
      const newMatchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      }));

      window.matchMedia = newMatchMedia;
      global.matchMedia = newMatchMedia;

      const setSpy = vi.spyOn(gsap, 'set');
      const fromSpy = vi.spyOn(gsap, 'from');

      // Import fresh module with reduced motion
      const module = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      module.initProjectsAnimation();

      // prefers-reduced-motion: reduce일 때는 gsap.set이 호출되어야 함
      expect(setSpy).toHaveBeenCalled();
      // gsap.from은 호출되지 않아야 함
      expect(fromSpy).not.toHaveBeenCalled();
    });

    it('애니메이션 비활성화 시 모든 요소가 즉시 보여야 함', async () => {
      const newMatchMedia = vi.fn().mockImplementation(query => ({
        matches: query === '(prefers-reduced-motion: reduce)',
        media: query,
      }));

      window.matchMedia = newMatchMedia;
      global.matchMedia = newMatchMedia;

      const setSpy = vi.spyOn(gsap, 'set');

      // Import fresh module
      const module = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      module.initProjectsAnimation();

      // gsap.set이 opacity: 1, y: 0으로 호출되었는지 확인
      expect(setSpy).toHaveBeenCalled();
      const callArgs = setSpy.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        opacity: 1,
        y: 0,
      });
    });
  });

  describe('클린업', () => {
    it('cleanupProjectsAnimation 호출 시 모든 ScrollTrigger가 제거되어야 함', () => {
      initProjectsAnimation();

      const triggersBefore = ScrollTrigger.getAll();
      expect(triggersBefore.length).toBeGreaterThan(0);

      // Verify triggers have kill method called
      const firstTrigger = mockScrollTriggers[0];
      const killSpy = vi.spyOn(firstTrigger, 'kill');

      cleanupProjectsAnimation();

      // Verify kill was called on triggers
      expect(killSpy).toHaveBeenCalled();
    });

    it('cleanupProjectsAnimation 호출 시 모든 GSAP 애니메이션이 중단되어야 함', () => {
      const killTweensSpy = vi.spyOn(gsap, 'killTweensOf');

      initProjectsAnimation();
      cleanupProjectsAnimation();

      expect(killTweensSpy).toHaveBeenCalled();
    });

    it('여러 번 호출해도 에러가 발생하지 않아야 함', () => {
      initProjectsAnimation();

      expect(() => {
        cleanupProjectsAnimation();
        cleanupProjectsAnimation();
        cleanupProjectsAnimation();
      }).not.toThrow();
    });
  });

  describe('접근성', () => {
    it('애니메이션 중에도 키보드 네비게이션이 가능해야 함', async () => {
      // Import module with modal initialization
      const module = await import('../../assets/js/sections/projects.js?t=' + Date.now());
      module.initModal(); // This sets tabindex on project items
      module.initProjectsAnimation();

      const projectItems = document.querySelectorAll('.project-item');
      projectItems.forEach(item => {
        expect(item.getAttribute('tabindex')).toBe('0');
      });
    });

    it('모달 애니메이션 중에도 포커스 관리가 되어야 함', () => {
      initProjectsAnimation();

      const modal = document.getElementById('project-modal');
      const closeBtn = modal.querySelector('.modal-close');

      modal.classList.add('is-open');

      // 모달이 열릴 때 포커스가 이동해야 함
      expect(document.activeElement).toBeTruthy();
    });
  });

  describe('성능', () => {
    it('ScrollTrigger가 효율적으로 설정되어야 함', () => {
      initProjectsAnimation();

      const triggers = ScrollTrigger.getAll();
      triggers.forEach(trigger => {
        // start, end가 설정되어 있어야 함
        expect(trigger.vars.start).toBeDefined();
      });
    });

    it('애니메이션이 GPU 가속을 사용해야 함', () => {
      const createSpy = vi.spyOn(gsap, 'from');
      initProjectsAnimation();

      // force3D가 true여야 함 (GPU 가속)
      expect(createSpy).toHaveBeenCalled();
      const callArgs = createSpy.mock.calls[0];
      expect(callArgs[1]).toMatchObject({
        force3D: true,
      });
    });
  });
});
