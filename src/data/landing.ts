export type NavLink = {
  href: string;
  label: string;
};

export type HighlightMetric = {
  label: string;
  value: string;
};

export type ExpertiseItem = {
  title: string;
  description: string;
  badge: string;
};

export type ProjectItem = {
  title: string;
  description: string;
  stats: string;
  tags: string[];
};

export type TimelineItem = {
  period: string;
  company: string;
  description: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

export type ToolboxItem = string;

export type SiteInfo = {
  initials: string;
  role: string;
  name: string;
  contactEmail: string;
};

export type HeroContent = {
  availabilityLabel: string;
  title: string;
  description: string;
  metrics: HighlightMetric[];
  primaryCta: string;
  secondaryCtaLabel: string;
  codeSample: string;
  socialLinks: SocialLink[];
};

export type ContactContent = {
  eyebrow: string;
  title: string;
  description: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
};

export type LandingContent = {
  site: SiteInfo;
  navLinks: NavLink[];
  hero: HeroContent;
  expertise: ExpertiseItem[];
  projects: ProjectItem[];
  process: TimelineItem[];
  toolbox: ToolboxItem[];
  contact: ContactContent;
  footerTagline: string;
};

export const landingContent: LandingContent = {
  site: {
    initials: "LH",
    role: "Frontend Developer",
    name: "이한 (Lee Han)",
    contactEmail: "dlgksk5@gmail.com"
  },
  navLinks: [
    { href: "#about", label: "소개" },
    { href: "#projects", label: "프로젝트" },
    { href: "#process", label: "경력" },
    { href: "#contact", label: "문의" }
  ],
  hero: {
    availabilityLabel: "새로운 협업 환영",
    title: "실시간 미디어와 배포 자동화에 강한 프론트엔드 개발자, 이한입니다.",
    description:
      "React, Next.js, TypeScript 기반으로 실시간 공연·VOD 플랫폼을 설계하고 개발부터 배포·운영까지 책임집니다. 사용자 경험과 운영 효율을 모두 높이는 것이 제 일입니다.",
    metrics: [
      { label: "프론트엔드 실무 경험", value: "5.3년" },
      { label: "상용 서비스 리드", value: "3건" },
      { label: "CI/CD 시간 절감", value: "70%" }
    ],
    primaryCta: "프로젝트 문의하기",
    secondaryCtaLabel: "배포 자동화",
    codeSample: `// blue-green 무중단 배포 구성 예시\nconst deployBlueGreen = async () => {\n  await triggerPipeline({ target: \"blue\" });\n  await healthCheck();\n  await switchTraffic(\"green\");\n};`,
    socialLinks: [
      { label: "GitHub", href: "https://github.com/dlgksk5" },
      { label: "이력서 다운로드", href: "/resume.pdf" }
    ]
  },
  expertise: [
    {
      title: "실시간 미디어 플랫폼",
      description:
        "PubNub, HLS, WebSocket을 활용해 공연과 VOD를 위한 실시간 서비스를 구축하고 안정적인 사용자 경험을 제공합니다.",
      badge: "Streaming"
    },
    {
      title: "성능 최적화 & UX",
      description:
        "SSR 설계, SWC 빌드 전환, 도커 이미지 최적화를 통해 LCP와 배포 시간을 크게 단축하며 성능과 경험을 동시에 끌어올립니다.",
      badge: "Performance"
    },
    {
      title: "DevOps & 협업",
      description:
        "Bamboo와 AWS CodeDeploy를 이용한 자동화 파이프라인, 블루-그린 배포 구축, 가이드 문서화로 팀의 효율을 높입니다.",
      badge: "Ops"
    }
  ],
  projects: [
    {
      title: "Superclub V2 프론트엔드",
      description:
        "팬 커뮤니티의 V2 개편을 리드하며 React 기반 UI 구조와 배포 파이프라인을 정비해 안정적으로 서비스했습니다.",
      stats: "2025.05 — 2025.08, FE Lead",
      tags: ["React", "Storybook", "CI/CD"]
    },
    {
      title: "Liveconnect CHINA 서비스",
      description:
        "실시간 공연·VOD 플랫폼을 Next.js 기반으로 설계하고 채팅, 스트리밍, 다국어를 포함한 사용자 경험을 구현했습니다.",
      stats: "2023.09 — 2024.01, 서비스 런칭",
      tags: ["Next.js", "SSR", "PubNub", "HLS"]
    },
    {
      title: "LAKUS Phase3",
      description:
        "서비스 전반의 성능 최적화와 다국어·결제 연동을 주도해 LCP를 4초→1.1초로 단축하고 배포 시간을 70% 절감했습니다.",
      stats: "2022.09 — 2023.04, 프로젝트 리드",
      tags: ["Next.js", "SWC", "i18n", "Docker"]
    }
  ],
  process: [
    {
      period: "2024.11 — Present",
      company: "주식회사 다이버스",
      description:
        "Superclub V2, Creta Admin 등 팬덤 & 데이터 플랫폼의 프론트엔드 개발과 운영을 담당하고 있습니다."
    },
    {
      period: "2022.04 — 2024.04",
      company: "주식회사 라이브커넥트",
      description:
        "Liveconnect, LAKUS 등 실시간 공연·VOD 서비스의 프론트엔드를 리딩하며 SSR, 스트리밍, 자동화를 구축했습니다."
    },
    {
      period: "2020.01 — 2022.04",
      company: "주식회사 엔엑스테크놀로지",
      description:
        "에너지 분석 솔루션 enbrix의 프론트엔드를 Next.js, TypeScript 기반으로 고도화하고 협업 프로세스를 정착시켰습니다."
    }
  ],
  toolbox: [
    "React",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Redux",
    "SWC",
    "Node.js",
    "Docker",
    "Kubernetes",
    "AWS",
    "CloudFront",
    "Bamboo",
    "PubNub",
    "HLS",
    "i18n",
    "Sass"
  ],
  contact: {
    eyebrow: "협업 문의",
    title: "실시간 서비스 경험이 필요하신가요?",
    description:
      "사용자 경험과 운영 효율 모두를 챙기고 싶다면 메일로 편하게 연락 주세요. 48시간 이내에 세부 일정과 제안으로 답변드리겠습니다.",
    secondaryCtaLabel: "이력서 PDF",
    secondaryCtaHref: "/resume.pdf"
  },
  footerTagline: "실시간 경험과 성능 최적화로 제품 가치를 높입니다."
};
