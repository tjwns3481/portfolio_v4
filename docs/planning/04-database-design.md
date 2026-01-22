# Data Structure (데이터 구조 설계)

> 정적 포트폴리오 사이트의 콘텐츠 데이터 구조
> (백엔드 없이 JSON 또는 JS 객체로 데이터 관리)

---

## MVP 캡슐

| # | 항목 | 내용 |
|---|------|------|
| 1 | 목표 | 더 좋은 연봉으로 이직하기 위한 차별화된 포트폴리오 사이트 |
| 2 | 페르소나 | HR 담당자 (기술을 모르지만 "우와" 반응을 유도해야 함) |
| 3 | 핵심 기능 | FEAT-1: 스크롤 시퀀스 애니메이션 + 인터렉션 요소 |
| 4 | 성공 지표 (노스스타) | 면접 요청 획득 |
| 5 | 입력 지표 | 1) 포트폴리오 링크 클릭률 2) 체류 시간 |
| 6 | 비기능 요구 | 모바일 반응형 지원, 초기 로딩 3초 이내 |
| 7 | Out-of-scope | 다크 모드, 다국어 지원, 블로그 기능 |
| 8 | Top 리스크 | 디자인 감각 부족으로 시각적 완성도 미달 |
| 9 | 완화/실험 | Awwwards, Dribbble 레퍼런스 참고 + 컬러/레이아웃 최소화 |
| 10 | 다음 단계 | 콘텐츠 데이터 작성 |

---

## 1. 데이터 관리 방식

정적 사이트이므로 백엔드/데이터베이스 없이 다음 방식 중 선택:

| 방식 | 장점 | 단점 | 추천 |
|------|------|------|------|
| **JS 객체** | 직접 참조 가능, 빠름 | 코드와 데이터 혼재 | ✅ 간단한 경우 |
| **JSON 파일** | 데이터 분리, 수정 용이 | fetch 필요 | ✅ 콘텐츠 많은 경우 |
| **마크다운** | 글 작성 편리 | 파싱 필요 | 블로그용 |

**선택: JS 객체 방식** (data.js 파일에 모든 콘텐츠 정의)

---

## 2. 데이터 구조 정의

### 2.1 전체 구조

```javascript
// data.js
const portfolioData = {
  meta: { ... },      // 사이트 메타 정보
  hero: { ... },      // 히어로 섹션
  about: { ... },     // 자기소개
  skills: { ... },    // 스킬 목록
  projects: [ ... ],  // 프로젝트 목록
  contact: { ... },   // 연락처
};

export default portfolioData;
```

### 2.2 Meta (메타 정보)

```javascript
meta: {
  siteName: "포트폴리오 | 홍길동",
  description: "4년차 웹 퍼블리셔 포트폴리오",
  url: "https://your-domain.com",
  ogImage: "/images/og-image.png",
  author: "홍길동",
  email: "email@example.com",
  github: "https://github.com/username",
  linkedin: "https://linkedin.com/in/username",
}
```

### 2.3 Hero (히어로 섹션)

```javascript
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
}
```

### 2.4 About (자기소개)

```javascript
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
}
```

### 2.5 Skills (스킬 목록)

```javascript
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
}
```

### 2.6 Projects (프로젝트 목록)

```javascript
projects: {
  title: "Projects",
  description: "주요 프로젝트들을 소개합니다.",
  items: [
    {
      id: 1,
      title: "프로젝트명 1",
      slug: "project-1",
      summary: "프로젝트에 대한 한 줄 요약",
      thumbnail: "/images/projects/project-1-thumb.jpg",
      images: [
        "/images/projects/project-1-1.jpg",
        "/images/projects/project-1-2.jpg"
      ],
      description: [
        "프로젝트 상세 설명 첫 번째 문단.",
        "프로젝트 상세 설명 두 번째 문단."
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
        live: "https://example.com",     // 라이브 링크 (없으면 null)
        github: null,                    // GitHub 링크 (없으면 null)
        figma: null                      // Figma 링크 (없으면 null)
      },
      isPublic: true,                    // 공개 가능 여부
      isFeatured: true,                  // 메인 프로젝트 여부
      order: 1                           // 표시 순서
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
      isPublic: false,                   // 비공개
      isFeatured: true,
      order: 2
    }
  ]
}
```

### 2.7 Contact (연락처)

```javascript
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
```

---

## 3. 파일 구조

### 3.1 데이터 파일 위치

```
portfolio/
├── assets/
│   └── js/
│       ├── data/
│       │   ├── data.js         # 메인 데이터 파일
│       │   ├── projects.js     # 프로젝트 데이터 (분리 시)
│       │   └── skills.js       # 스킬 데이터 (분리 시)
│       └── main.js
├── images/
│   ├── projects/               # 프로젝트 이미지
│   │   ├── project-1-thumb.jpg
│   │   ├── project-1-1.jpg
│   │   └── ...
│   ├── profile/               # 프로필 이미지
│   │   └── profile.jpg
│   └── icons/                 # 아이콘 SVG
└── ...
```

### 3.2 데이터 사용 예시

```javascript
// main.js
import portfolioData from './data/data.js';

// 히어로 섹션 렌더링
function renderHero() {
  const { hero } = portfolioData;
  document.querySelector('.hero-name').textContent = hero.name;
  document.querySelector('.hero-title').textContent = hero.title;
}

// 프로젝트 섹션 렌더링
function renderProjects() {
  const { projects } = portfolioData;
  const container = document.querySelector('.projects-grid');

  projects.items
    .filter(p => p.isFeatured)
    .sort((a, b) => a.order - b.order)
    .forEach(project => {
      container.innerHTML += createProjectCard(project);
    });
}
```

---

## 4. 이미지 관리 가이드

### 4.1 이미지 사양

| 용도 | 크기 | 포맷 | 비고 |
|------|------|------|------|
| 프로젝트 썸네일 | 600x400px | WebP (jpg fallback) | 압축률 80% |
| 프로젝트 상세 | 1200x800px | WebP (jpg fallback) | 압축률 80% |
| 프로필 사진 | 400x400px | WebP (jpg fallback) | 압축률 85% |
| OG 이미지 | 1200x630px | PNG | SNS 공유용 |

### 4.2 이미지 네이밍 규칙

```
project-{slug}-thumb.webp    # 썸네일
project-{slug}-{number}.webp # 상세 이미지
profile.webp                 # 프로필
og-image.png                 # OG 이미지
```

---

## 5. 콘텐츠 수정 가이드

### 5.1 프로젝트 추가 시

1. `data.js`의 `projects.items` 배열에 새 객체 추가
2. `images/projects/` 폴더에 이미지 추가
3. `order` 값으로 표시 순서 조정

### 5.2 스킬 추가 시

1. `data.js`의 `skills.categories` 내 해당 카테고리에 추가
2. `level` 값은 0-100 사이 숫자

### 5.3 연락처 수정 시

1. `data.js`의 `contact` 객체 수정
2. `meta` 객체의 관련 정보도 함께 수정

---

## Decision Log

| # | 결정 | 이유 | 날짜 |
|---|------|------|------|
| D1 | JS 객체 방식 | 간단한 구조, fetch 불필요, 빠른 접근 | - |
| D2 | 단일 data.js 파일 | 관리 용이, 분리 필요 시 나중에 분리 | - |
| D3 | 이미지는 WebP 우선 | 용량 감소, 로딩 속도 향상 | - |
| D4 | isPublic 플래그 | NDA 프로젝트 구분 | - |
