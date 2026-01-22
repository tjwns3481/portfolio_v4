// @TASK T0.3 - 데이터 파일 구조 생성
// @SPEC docs/planning/04-database-design.md

/**
 * Portfolio Data
 * 정적 사이트의 콘텐츠 데이터
 * 수정 시 이 파일만 편집하면 됩니다.
 */

const portfolioData = {
  // 사이트 메타 정보
  meta: {
    siteName: "포트폴리오 | 홍길동",
    description: "4년차 웹 퍼블리셔 포트폴리오",
    url: "https://your-domain.com",
    ogImage: "/images/og-image.png",
    author: "홍길동",
    email: "email@example.com",
    github: "https://github.com/username",
    linkedin: "https://linkedin.com/in/username",
  },

  // 히어로 섹션
  hero: {
    greeting: "안녕하세요",
    name: "홍길동",
    title: "웹 퍼블리셔",
    subtitle: "4년차 | HTML, CSS, JavaScript",
    description: "사용자 경험을 고려한 인터랙티브 웹을 만듭니다.",
    cta: {
      text: "프로젝트 보기",
      target: "#projects"
    }
  },

  // About 섹션
  about: {
    title: "About Me",
    profileImage: "/images/profile/profile.jpg",
    introduction: [
      "안녕하세요, 4년차 웹 퍼블리셔 홍길동입니다.",
      "사용자 경험을 고려한 인터랙티브한 웹 페이지를 만드는 것을 좋아합니다.",
      "특히 스크롤 기반 애니메이션과 마이크로 인터랙션 구현에 강점이 있습니다."
    ],
    highlights: [
      {
        icon: "code",
        title: "4년차 퍼블리셔",
        description: "다양한 웹 프로젝트 경험"
      },
      {
        icon: "animation",
        title: "애니메이션 전문",
        description: "GSAP, CSS Animation"
      },
      {
        icon: "responsive",
        title: "반응형 웹",
        description: "모바일 퍼스트 접근"
      }
    ],
    resume: {
      show: true,
      file: "/files/resume.pdf",
      text: "이력서 다운로드"
    }
  },

  // Skills 섹션
  skills: {
    title: "Skills",
    categories: [
      {
        name: "마크업 & 스타일",
        items: [
          { name: "HTML5", level: 90, icon: "html5" },
          { name: "CSS3", level: 90, icon: "css3" },
          { name: "SCSS/Sass", level: 80, icon: "sass" },
          { name: "반응형 웹", level: 85, icon: "responsive" }
        ]
      },
      {
        name: "JavaScript",
        items: [
          { name: "Vanilla JS (ES6+)", level: 75, icon: "javascript" },
          { name: "GSAP", level: 80, icon: "gsap" },
          { name: "jQuery", level: 85, icon: "jquery" }
        ]
      },
      {
        name: "프레임워크",
        items: [
          { name: "React", level: 60, icon: "react" },
          { name: "Vue.js", level: 60, icon: "vue" }
        ]
      },
      {
        name: "도구 & 협업",
        items: [
          { name: "Git", level: 70, icon: "git" },
          { name: "Figma", level: 75, icon: "figma" },
          { name: "VS Code", level: 90, icon: "vscode" }
        ]
      }
    ]
  },

  // Projects 섹션
  projects: {
    title: "Projects",
    description: "주요 프로젝트들을 소개합니다.",
    items: [
      {
        id: 1,
        title: "프로젝트명 1",
        slug: "project-1",
        summary: "스크롤 기반 인터랙티브 웹사이트",
        thumbnail: "/images/projects/project-1-thumb.jpg",
        images: [
          "/images/projects/project-1-1.jpg",
          "/images/projects/project-1-2.jpg"
        ],
        description: [
          "프로젝트 상세 설명 첫 번째 문단입니다.",
          "프로젝트 상세 설명 두 번째 문단입니다."
        ],
        role: "마크업 및 애니메이션 구현",
        contribution: "70%",
        duration: "2023.06 - 2023.08",
        team: "퍼블리셔 2명, 개발자 3명",
        tech: ["HTML5", "SCSS", "JavaScript", "GSAP"],
        features: [
          "스크롤 기반 애니메이션 구현",
          "반응형 웹 대응",
          "크로스 브라우저 호환"
        ],
        challenges: [
          {
            problem: "복잡한 스크롤 시퀀스 구현",
            solution: "GSAP ScrollTrigger를 활용하여 성능 최적화"
          }
        ],
        links: {
          live: "https://example.com",
          github: null,
          figma: null
        },
        isPublic: true,
        isFeatured: true,
        order: 1
      },
      {
        id: 2,
        title: "프로젝트명 2",
        slug: "project-2",
        summary: "비공개 프로젝트 - 스크린샷과 설명으로 대체",
        thumbnail: "/images/projects/project-2-thumb.jpg",
        images: [
          "/images/projects/project-2-1.jpg"
        ],
        description: [
          "NDA로 인해 상세 내용을 공개할 수 없습니다.",
          "스크린샷과 역할 설명으로 대체합니다."
        ],
        role: "퍼블리싱 전체 담당",
        contribution: "100%",
        duration: "2024.01 - 2024.03",
        team: "퍼블리셔 1명, 개발자 2명",
        tech: ["HTML5", "CSS3", "JavaScript", "Vue.js"],
        features: [
          "컴포넌트 기반 퍼블리싱",
          "디자인 시스템 구축 참여"
        ],
        challenges: [],
        links: {
          live: null,
          github: null,
          figma: null
        },
        isPublic: false,
        isFeatured: true,
        order: 2
      }
    ]
  },

  // Contact 섹션
  contact: {
    title: "Contact",
    description: "함께 일하고 싶으시다면 연락주세요!",
    cta: "이메일 보내기",
    email: "email@example.com",
    socials: [
      {
        name: "GitHub",
        url: "https://github.com/username",
        icon: "github"
      },
      {
        name: "LinkedIn",
        url: "https://linkedin.com/in/username",
        icon: "linkedin"
      }
    ],
    footer: {
      copyright: "© 2025 홍길동. All rights reserved.",
      builtWith: "Built with Vanilla JS & GSAP"
    }
  }
};

export default portfolioData;
