/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA CONSTANTS
 * ============================================================================
 * Update ANY text, links, skills, experience, projects, or education here.
 * Every section of the portfolio reads directly from this single file.
 */

export type ProjectCategory = "All" | "Mobile" | "Web";

export type SkillIconKey =
  | "globe"
  | "smartphone"
  | "layers"
  | "database"
  | "wrench";

export interface NavLink {
  label: string;
  href: string;
}

export interface HighlightStat {
  value: string;
  label: string;
  detail: string;
}

export type PillarIconKey = "smartphone" | "code" | "gauge";

export interface FocusPillar {
  icon: PillarIconKey;
  title: string;
  description: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  icon: SkillIconKey;
  description: string;
  skills: string[];
}

export interface ExperienceRole {
  title: string;
  period: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  totalPeriod: string;
  isCurrent?: boolean;
  roles: ExperienceRole[];
  tags: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  platform: string;
  impactBadge: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  links?: {
    live?: string;
    github?: string;
    playStore?: string;
  };
}

export interface EducationItem {
  id: string;
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
}

export const SITE_CONFIG = {
  title: "Rahul Manchodi | React Native & Frontend Developer",
  description:
    "Portfolio of Rahul Manchodi — React Native, React.js, Next.js, and TypeScript Developer building high-performance mobile and web applications.",
  copyrightName: "Rahul Manchodi",
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const PROFILE = {
  name: "Rahul Manchodi",
  initials: "RM",
  role: "React Native & Frontend Developer",
  subRoles: ["React Native CLI", "React.js & Next.js", "TypeScript"],
  availabilityText: "Open to Frontend & React Native Opportunities",
  isAvailable: true,
  location: "Hyderabad, India",
  email: "rahulmanchodi08@gmail.com",
  phone: "+91 6301152007",
  phoneHref: "tel:+916301152007",
  resumeUrl: "/Rahul_Manchodi_Resume.pdf",
  resumeFileName: "Rahul_Manchodi_Resume.pdf",
  headline:
    "Building high-performance mobile and web applications engineered for scale.",
  summary:
    "Frontend & Mobile Developer (System Engineer) with ~2 years of experience shipping production applications using React Native, React.js, Next.js, and TypeScript. Specialized in GraphQL/REST APIs, Redux Toolkit, Firebase, large-dataset rendering, low-bandwidth media optimization, and end-to-end Google Play Store deployments.",
  aboutParagraphs: [
    "I'm a System Engineer at Worthit Consultancy Services Pvt. Ltd. in Hyderabad, where I build and maintain production mobile and web applications from architecture through Google Play Store release.",
    "Across mobile and web, I focus on real-world engineering reliability: smooth infinite scrolling, HLS video streaming on constrained networks, 50,000+ record dashboards with streaming data fetching, and complex multi-role booking workflows.",
    "Beyond frontend and mobile engineering, I also work with Java, Spring Boot, Python, FastAPI, PostgreSQL, and MySQL—helping me collaborate effectively across the full stack.",
  ],
  socials: {
    github: "https://github.com/ManchodiRahulGandhi",
    githubHandle: "github.com/ManchodiRahulGandhi",
    linkedin: "https://linkedin.com/in/rahulManchodi",
    linkedinHandle: "linkedin.com/in/rahulManchodi",
  },
} as const;

export const HIGHLIGHTS: HighlightStat[] = [
  {
    value: "~2 Years",
    label: "Production Experience",
    detail: "Mobile & Web Engineering",
  },
  {
    value: "2+ Apps",
    label: "Google Play Releases",
    detail: "End-to-end AAB builds & updates",
  },
  {
    value: "50,000+",
    label: "Records Rendered",
    detail: "Streaming fetch & virtualization",
  },
  {
    value: "2–5 sec",
    label: "HLS Video Load Time",
    detail: "Down from 2–3 min on low bandwidth",
  },
];

export const FOCUS_PILLARS: FocusPillar[] = [
  {
    icon: "smartphone",
    title: "Production Mobile Apps",
    description:
      "React Native CLI, TypeScript, Firebase, Google Maps, deep linking, and end-to-end Google Play Store AAB releases.",
  },
  {
    icon: "code",
    title: "Modern Web Interfaces",
    description:
      "React.js & Next.js (SSR) web applications built with modular Tailwind CSS & Material UI design systems.",
  },
  {
    icon: "gauge",
    title: "Performance at Scale",
    description:
      "Streaming data fetching, list virtualization for 50,000+ records, and HLS streaming for low-bandwidth networks.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend-web",
    title: "Frontend & Web",
    icon: "globe",
    description:
      "Modern, responsive web applications with SSR, modular design systems, and strong type safety.",
    skills: [
      "React.js",
      "Next.js (SSR)",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Responsive Design",
    ],
  },
  {
    id: "mobile",
    title: "Mobile Development",
    icon: "smartphone",
    description:
      "Cross-platform React Native apps with native integrations, notifications, maps, and store publishing.",
    skills: [
      "React Native CLI",
      "NativeWind",
      "React Navigation",
      "Firebase Auth",
      "Firebase Cloud Messaging (FCM)",
      "Firebase Firestore",
      "Notifee",
      "Deep Linking",
      "Google Maps",
    ],
  },
  {
    id: "state-apis",
    title: "State, APIs & Performance",
    icon: "layers",
    description:
      "Predictable state architecture, GraphQL/REST integrations, and smooth rendering at scale.",
    skills: [
      "Redux Toolkit",
      "GraphQL",
      "Apollo Client",
      "REST APIs",
      "List Virtualization",
      "Streaming Data Fetching",
      "HLS (M3U8) Streaming",
      "Performance Optimization",
    ],
  },
  {
    id: "backend-db",
    title: "Backend & Databases",
    icon: "database",
    description:
      "Working knowledge of server-side APIs and relational/NoSQL data modeling.",
    skills: [
      "Java",
      "Spring Boot",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "MySQL",
      "SQL (Queries, Joins, CRUD)",
    ],
  },
  {
    id: "tools-release",
    title: "Tools & Release Management",
    icon: "wrench",
    description:
      "Daily development workflow, API testing, Android builds, and production store rollouts.",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Android Studio",
      "Gradle",
      "Google Play Console (AAB)",
      "VS Code",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "worthit-consultancy",
    company: "Worthit Consultancy Services Pvt. Ltd.",
    location: "Hyderabad, India",
    totalPeriod: "Mar 2025 – Present",
    isCurrent: true,
    tags: [
      "React Native",
      "React 18",
      "TypeScript",
      "GraphQL",
      "Redux Toolkit",
      "Firebase",
      "Google Play Store",
    ],
    roles: [
      {
        title: "System Engineer",
        period: "Jun 2026 – Present",
        highlights: [
          "Develop and maintain production React Native & TypeScript mobile applications, owning core business workflows, reusable component architecture, and Redux Toolkit state management.",
          "Integrate GraphQL (Apollo Client) and REST APIs, real-time chat, Google Maps location services, and Firebase/Notifee push notifications across customer and service partner apps.",
          "Manage Android production builds (AAB), app performance tuning, Google Play Store deployments, and ongoing release updates.",
        ],
      },
      {
        title: "Software Engineer Trainee",
        period: "Mar 2025 – May 2026",
        highlights: [
          "Developed a high-performance React Native short-video sharing app with HLS (M3U8) streaming, Firebase OTP authentication, deep linking, and FCM push notifications.",
          "Engineered a React 18 & TypeScript workforce management web platform handling 50,000+ records via streaming data fetching, virtualization, and non-blocking rendering.",
          "Built reusable UI components with Tailwind CSS and Material UI, improving delivery speed and visual consistency across modules.",
        ],
      },
    ],
  },
  {
    id: "goo-business",
    company: "Goo Business",
    location: "India",
    totalPeriod: "Jun 2024 – Nov 2024",
    isCurrent: false,
    tags: ["React.js", "JavaScript", "Responsive Design", "UI Optimization"],
    roles: [
      {
        title: "Web Developer Intern",
        period: "Jun 2024 – Nov 2024",
        highlights: [
          "Built and enhanced responsive web pages using React.js, delivering dynamic UI components and optimizing page performance across desktop and mobile devices.",
        ],
      },
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = ["All", "Mobile", "Web"];

export const PROJECTS: ProjectItem[] = [
  {
    id: "home-services-platform",
    title: "Home Services Booking & Partner Management Platform",
    subtitle: "Dual Customer & Service Partner Mobile Ecosystem",
    category: "Mobile",
    platform: "React Native CLI · Android",
    impactBadge: "Production · Google Play Store",
    summary:
      "End-to-end home services marketplace powering both Customer and Service Partner mobile applications with booking management, RFQ bidding, live chat, and location tracking.",
    highlights: [
      "Built dual Customer and Service Partner apps supporting authentication, booking lifecycle, Request for Quotation (RFQ), partner quotations, and job rebroadcasting workflows.",
      "Integrated GraphQL APIs via Apollo Client, real-time chat, document uploads, Google Maps location services, and Firebase/Notifee notifications.",
      "Managed Android AAB production builds, Google Play Store deployments, app updates, and release maintenance.",
    ],
    techStack: [
      "React Native CLI",
      "TypeScript",
      "Redux Toolkit",
      "GraphQL",
      "Apollo Client",
      "Firebase",
      "Notifee",
      "Google Maps",
    ],
    links: {
      // Add live / GitHub / Play Store links anytime:
      // playStore: "https://play.google.com/store/apps/details?id=...",
    },
  },
  {
    id: "workforce-management-web",
    title: "Workforce Management & Resource Optimization Platform",
    subtitle: "Enterprise Predictive Analytics Dashboard",
    category: "Web",
    platform: "React 18 · TypeScript Web App",
    impactBadge: "50,000+ Records · Non-blocking UI",
    summary:
      "Centralized workforce analytics web application for forecasting, skill-gap analysis, and employee retention tracking engineered to render massive datasets smoothly.",
    highlights: [
      "Developed a centralized predictive analytics dashboard for workforce forecasting, gap analysis, and employee retention tracking.",
      "Designed a hybrid Material UI and Tailwind CSS component system with reusable, customizable UI primitives and Redux Toolkit global state.",
      "Optimized rendering for 50,000+ records using streaming-based API data fetching and list virtualization for smooth, non-blocking interactions.",
    ],
    techStack: [
      "React 18",
      "TypeScript",
      "Redux Toolkit",
      "Tailwind CSS",
      "Material UI",
      "REST APIs",
    ],
    links: {},
  },
  {
    id: "short-video-app",
    title: "Short Video Sharing Mobile Application",
    subtitle: "High-Performance Short-Form Video Platform",
    category: "Mobile",
    platform: "React Native CLI · Android",
    impactBadge: "Load Time: 2–3 min → 2–5 sec",
    summary:
      "Short-form video Android application enabling video upload, playback, and engagement with adaptive streaming tuned for low-bandwidth mobile networks.",
    highlights: [
      "Implemented HLS (M3U8) adaptive video streaming, reducing video load times from 2–3 minutes down to 2–5 seconds on low-bandwidth networks.",
      "Eliminated infinite-scroll lag via virtualized lists and integrated Firebase OTP authentication with SMS autofill, FCM push notifications, and multi-language (i18n) support.",
      "Handled Google Play Store publishing, including Android App Bundle (AAB) build generation and release management.",
    ],
    techStack: [
      "React Native CLI",
      "JavaScript",
      "HLS (M3U8)",
      "Firebase Auth",
      "FCM",
      "i18n",
    ],
    links: {},
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: "btech-ece",
    degree: "Bachelor of Technology (B.Tech)",
    field: "Electronics and Communication Engineering (ECE)",
    institution: "Sree Vahini Institute of Science and Technology",
    location: "Tiruvuru, Andhra Pradesh",
    period: "2019 – 2023",
  },
];

export const CONTACT_SECTION = {
  eyebrow: "Get in Touch",
  heading: "Let's build something fast, reliable, and impactful.",
  description:
    "Looking for a React Native, React.js, or Next.js developer who can own features from UI architecture to production deployment? Feel free to reach out directly via email, phone, or LinkedIn.",
  ctaPrimaryLabel: "Send an Email",
  ctaSecondaryLabel: "Download Resume",
} as const;
