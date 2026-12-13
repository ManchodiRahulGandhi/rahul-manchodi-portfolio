/**
 * ============================================================================
 * CENTRALIZED PORTFOLIO DATA CONSTANTS
 * ============================================================================
 * Update ANY text, links, skills, experience, projects, or education here.
 * Every section of the portfolio reads directly from this single file.
 */

export type ProjectCategory = "All" | "Mobile" | "Web";

export type ProjectVisualType =
  | "mobile-dual"
  | "analytics-grid"
  | "video-stream"
  | "nextjs-portfolio";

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
  coreSkills: string[];
  skills: string[];
}

export interface ExperienceRole {
  title: string;
  period: string;
  badge?: string;
  highlights: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  location: string;
  totalPeriod: string;
  isCurrent?: boolean;
  tags: string[];
  roles: ExperienceRole[];
}

export interface ProjectCaseStudy {
  challenge: string;
  architecture: string[];
  outcome: string;
}

export interface PlayStoreLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, "All">;
  visualType: ProjectVisualType;
  platform: string;
  impactBadge: string;
  summary: string;
  highlights: string[];
  techStack: string[];
  caseStudy: ProjectCaseStudy;
  links?: {
    live?: string;
    github?: string;
    playStoreApps?: PlayStoreLink[];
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

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  summary: string;
}

export interface WorkbenchTab {
  id: "mobile" | "web" | "stack";
  label: string;
  badge: string;
  title: string;
  fileName: string;
  metrics: { label: string; value: string }[];
  codeLines: string[];
}

export function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) {
    return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "");
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  if (process.env.VERCEL_URL) {
    return `https://${process.env.VERCEL_URL}`;
  }
  return "http://localhost:3000";
}

export const SITE_CONFIG = {
  title: "Rahul Manchodi | React Native & Frontend Developer",
  description:
    "Portfolio of Rahul Manchodi — React Native, React.js, Next.js, and TypeScript Developer building high-performance mobile and web applications.",
  copyrightName: "Rahul Gandhi Manchodi",
  keywords: [
    "Rahul Manchodi",
    "Rahul Gandhi Manchodi",
    "React Native Developer",
    "Frontend Developer",
    "React.js Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Hyderabad Software Engineer",
  ],
} as const;

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Skills", href: "/skills" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Education", href: "/education" },
  { label: "Contact", href: "/contact" },
];

export const PROFILE = {
  name: "Rahul Manchodi",
  fullName: "Rahul Gandhi Manchodi",
  initials: "RM",
  avatarUrl: "/images/profile.jpg",
  role: "React Native & Frontend Developer",
  subRoles: ["React Native CLI", "React.js & Next.js", "TypeScript"],
  availabilityText: "Open to Frontend & React Native Roles",
  noticePeriod: "2 Months Notice",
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
    linkedin: "https://www.linkedin.com/in/rahulmanchodi",
    linkedinHandle: "linkedin.com/in/rahulmanchodi",
  },
} as const;

export const WORKBENCH_TABS: WorkbenchTab[] = [
  {
    id: "mobile",
    label: "Mobile Apps",
    badge: "Android · iOS Prod",
    title: "Home Services Platform: Live Maps, ETA & Firestore Chat",
    fileName: "BookingLiveTrip.ts",
    metrics: [
      { label: "Navigation", value: "Maps + ETA" },
      { label: "Live Chat", value: "Firestore" },
      { label: "Play Store", value: "3 Live Apps" },
    ],
    codeLines: [
      "const trip = usePartnerLiveLocation({",
      "  bookingId, status: BOOKING_STATUS.TRIP_STARTED,",
      "  routeMap: { partnerGps, customerPin },",
      "  customerView: { etaMinutes, distanceKm },",
      "  chat: firestoreBookingThread(bookingId),",
      "});",
    ],
  },
  {
    id: "web",
    label: "Web Scale",
    badge: "50,000+ Rows",
    title: "Streaming Analytics & Virtualized Grid",
    fileName: "WorkforceGrid.tsx",
    metrics: [
      { label: "Dataset Size", value: "50,000+" },
      { label: "UI Blocking", value: "0 ms lag" },
      { label: "Web Stack", value: "React 18 + TS" },
    ],
    codeLines: [
      "const { rows, isStreaming } = useStreamedRows({",
      "  endpoint: '/api/workforce/forecast',",
      "  chunkSize: 500,",
      "  virtualizer: { overscan: 12 },",
      "  store: reduxToolkitSlice,",
      "});",
    ],
  },
  {
    id: "stack",
    label: "Tech Stack",
    badge: "Production",
    title: "End-to-End Frontend & Mobile Profile",
    fileName: "engineer.config.ts",
    metrics: [
      { label: "Experience", value: "~2 Years" },
      { label: "Core UI", value: "RN · Next.js" },
      { label: "APIs", value: "GraphQL · REST" },
    ],
    codeLines: [
      "export const profile = {",
      "  role: 'System Engineer',",
      "  mobile: ['React Native CLI', 'Firebase', 'Maps'],",
      "  web: ['React.js', 'Next.js (SSR)', 'TypeScript'],",
      "  state: ['Redux Toolkit', 'Apollo Client'],",
      "} as const;",
    ],
  },
];

export const HIGHLIGHTS: HighlightStat[] = [
  {
    value: "~2 Years",
    label: "Production Experience",
    detail: "Mobile & Web Engineering",
  },
  {
    value: "3 Apps",
    label: "Live on Google Play",
    detail: "Android & iOS production builds",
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
    coreSkills: ["React.js", "Next.js (SSR)", "TypeScript", "Tailwind CSS"],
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
    coreSkills: [
      "React Native CLI",
      "Firebase Auth",
      "Firebase Cloud Messaging (FCM)",
      "Google Maps",
    ],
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
    coreSkills: ["Redux Toolkit", "GraphQL", "Apollo Client", "REST APIs"],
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
    coreSkills: ["Java", "Spring Boot", "PostgreSQL"],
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
    coreSkills: ["Git", "GitHub", "Google Play Console (AAB)"],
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
        badge: "Promoted",
        highlights: [
          "Develop and maintain production React Native & TypeScript mobile apps (Customer & Service Partner), owning RFQ bidding, site-visit workflows, price negotiations, and Redux Toolkit state.",
          "Integrated Google Maps live location tracking with customer ETA & distance estimates, Firebase Firestore real-time chat, GraphQL (Apollo Client) APIs, and Firebase/Notifee push notifications.",
          "Manage Android production builds (AAB), before/after completion proof & warranty workflows, Google Play Store deployments, and ongoing release updates.",
        ],
      },
      {
        title: "Software Engineer Trainee",
        period: "Mar 2025 – May 2026",
        highlights: [
          "Developed a high-performance React Native short-video sharing app with HLS (M3U8) streaming (cutting load times from 2–3 min to 2–5 sec), Firebase OTP auth, deep linking, and FCM notifications.",
          "Engineered a React 18 & TypeScript workforce management web platform handling 50,000+ records via streaming data fetching, virtualization, and non-blocking rendering.",
          "Built reusable UI components with Tailwind CSS and Material UI, improving delivery speed and visual consistency across modules.",
        ],
      },
    ],
  },
  {
    id: "goo-business",
    company: "Goo Business",
    location: "Remote · India",
    totalPeriod: "Jun 2024 – Nov 2024",
    isCurrent: false,
    tags: ["React.js", "JavaScript", "Responsive Design", "UI Optimization"],
    roles: [
      {
        title: "Web Developer Intern",
        period: "Jun 2024 – Nov 2024",
        badge: "Internship",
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
    visualType: "mobile-dual",
    platform: "React Native CLI · Android & iOS",
    impactBadge: "In Production · Android & iOS",
    summary:
      "Cross-platform (Android & iOS) home services marketplace currently in production, featuring live Google Maps tracking with customer ETA & distance, Firebase Firestore real-time chat, RFQ bidding, site-visit quotes, and price negotiation.",
    highlights: [
      "Google Maps & Live ETA: Partners view customer locations and routes on an interactive map while real-time GPS tracking surfaces clear Estimated Time (ETA) and distance to customers.",
      "Firebase Firestore Chat & Alerts: Implemented real-time Partner–Customer messaging via Cloud Firestore paired with FCM & Notifee trip/booking push notifications.",
      "Full RFQ, Site-Visit & Booking Lifecycle: Built GraphQL (Apollo Client), Redux Toolkit, and NativeWind workflows covering fixed/negotiable quotes, counter-offer negotiations, before/after proof photos, warranty logging, and Play Store AAB releases.",
    ],
    techStack: [
      "React Native CLI",
      "TypeScript",
      "NativeWind",
      "Redux Toolkit",
      "Apollo GraphQL",
      "React Navigation",
      "Google Maps",
      "Firebase Firestore",
      "Notifee",
    ],
    caseStudy: {
      challenge:
        "Coordinate real-time GPS tracking, live chat, multi-step pricing negotiations, and strict booking transitions (pending_quote → quoted → confirmed → trip_started → in_progress → completed) across two separate production mobile apps.",
      architecture: [
        "Google Maps Route & Live GPS Tracking: Built live partner location broadcasting on trip start so partners see customer coordinates on a route map while customers receive clear live ETA and distance updates.",
        "Firebase Firestore Real-Time Chat & Notifications: Implemented instant Customer–Partner chat threads in Cloud Firestore alongside FCM & Notifee push notifications for quotes, trips, and job updates.",
        "RFQ, Site-Visit & Negotiation Engine: Modeled Standard vs. Site-Visit quotes, counter-offer price negotiation timelines, material purchase claims, before/after completion proof photos, and warranty attachment using Redux Toolkit thunks, Apollo GraphQL, React Navigation, and NativeWind.",
      ],
      outcome:
        "Both Customer and Service Partner applications are live in production across Android and iOS and published on Google Play Store.",
    },
    links: {
      playStoreApps: [
        {
          label: "Customer App",
          url: "https://play.google.com/store/apps/details?id=com.handyman.go",
        },
        {
          label: "Partner App",
          url: "https://play.google.com/store/apps/details?id=com.handymanGo.partner",
        },
      ],
    },
  },
  {
    id: "workforce-management-web",
    title: "Workforce Management & Resource Optimization Platform",
    subtitle: "Enterprise Predictive Analytics Dashboard",
    category: "Web",
    visualType: "analytics-grid",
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
    caseStudy: {
      challenge:
        "Rendering 50,000+ workforce records at once caused browser main-thread freezes, slow initial paint, and sluggish filter interactions.",
      architecture: [
        "Implemented streaming-based API data fetching so records hydrate incrementally rather than blocking on a single massive JSON payload.",
        "Combined list virtualization with memoized row cells to keep DOM node count constant regardless of dataset size.",
        "Built a hybrid Material UI + Tailwind CSS design system backed by Redux Toolkit for consistent enterprise analytics modules.",
      ],
      outcome:
        "Delivered smooth, non-blocking scrolling and filtering across 50,000+ records in production.",
    },
    links: {},
  },
  {
    id: "short-video-app",
    title: "Short Video Sharing Mobile Application",
    subtitle: "High-Performance Short-Form Video Platform",
    category: "Mobile",
    visualType: "video-stream",
    platform: "React Native CLI · Android & iOS",
    impactBadge: "2–5s HLS · Android in Prod",
    summary:
      "Cross-platform (Android & iOS) short-form video application—currently live in production on Android—enabling video upload, playback, and engagement with adaptive HLS streaming tuned for low-bandwidth networks.",
    highlights: [
      "Implemented HLS (M3U8) adaptive video streaming, reducing video load times from 2–3 minutes down to 2–5 seconds on low-bandwidth networks.",
      "Eliminated infinite-scroll lag via virtualized lists and integrated Firebase OTP authentication with SMS autofill, FCM push notifications, and multi-language (i18n) support.",
      "Built with cross-platform Android & iOS support and published the production Android release (AAB) on Google Play Store.",
    ],
    techStack: [
      "React Native CLI",
      "JavaScript",
      "HLS (M3U8)",
      "Firebase Auth",
      "FCM",
      "i18n",
    ],
    caseStudy: {
      challenge:
        "Full MP4 video downloads took 2–3 minutes to buffer on constrained mobile networks, and rapid vertical feed scrolling caused frame drops.",
      architecture: [
        "Switched playback to adaptive HLS (M3U8) segmented streaming so playback begins within seconds at network-appropriate bitrates.",
        "Tuned virtualized feed rendering and active-view playback lifecycle to prevent off-screen decoder contention.",
        "Added Firebase OTP SMS autofill, FCM deep-linked notifications, and multi-language (i18n) support across Android & iOS targets.",
      ],
      outcome:
        "Cut video startup latency from 2–3 minutes down to 2–5 seconds on low-bandwidth networks; Android app is currently live in production on Google Play Store.",
    },
    links: {
      playStoreApps: [
        {
          label: "Play Store (Android)",
          url: "https://play.google.com/store/apps/details?id=com.xeways.yeet",
        },
      ],
    },
  },
  {
    id: "developer-portfolio",
    title: "Developer Portfolio & Multi-Theme Showcase",
    subtitle: "Next.js 15 App Router · Open Source",
    category: "Web",
    visualType: "nextjs-portfolio",
    platform: "Next.js 15 · TypeScript",
    impactBadge: "8 Live Themes · Static SEO",
    summary:
      "Personal developer portfolio engineered with Next.js 15 App Router, React 19, TypeScript, and Tailwind CSS v4 featuring multi-route navigation, dynamic project case-study routes, and an 8-theme CSS-token engine.",
    highlights: [
      "Structured multi-route Next.js App Router architecture (/about, /skills, /experience, /projects, /education, /contact) plus statically generated /projects/[id] dynamic case-study pages.",
      "Built a zero-flash theme persistence pipeline injecting CSS custom properties before hydration across 8 curated light and dark palettes.",
      "Configured dynamic Next.js ImageResponse Open Graph cards, SVG app icon generation, and per-route SEO metadata.",
    ],
    techStack: [
      "Next.js 15",
      "React 19",
      "TypeScript",
      "Tailwind CSS v4",
      "Lucide Icons",
    ],
    caseStudy: {
      challenge:
        "Deliver an expressive, recruiter-friendly portfolio with instant theme switching (no dark/light hydration flicker) and rich social preview cards.",
      architecture: [
        "Inline pre-hydration theme bootstrap in layout.tsx synchronizing localStorage tokens onto root CSS variables.",
        "Typed data-driven UI components with accessible keyboard-navigable dialogs, category tabs, and scroll-spy navigation.",
        "Built-in Next.js opengraph-image.tsx and icon.tsx routes generating crisp social cards and favicons at build time.",
      ],
      outcome:
        "100% statically prerendered Next.js 15 site with clean social sharing metadata and full open-source code on GitHub.",
    },
    links: {
      live: "https://rahul-manchodi-portfolio.vercel.app",
      github:
        "https://github.com/ManchodiRahulGandhi/rahul-manchodi-portfolio",
    },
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

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: "nareshit-java-fullstack",
    title: "Full Stack Java Web Development",
    issuer: "NareshIT",
    period: "2024",
    summary:
      "Core Java, JDBC, Servlets, Spring Boot, RESTful Web Services, SQL, and frontend fundamentals.",
  },
  {
    id: "goo-business-intern",
    title: "Web Developer Internship Certificate",
    issuer: "Goo Business",
    period: "Jun 2024 – Nov 2024",
    summary:
      "Built responsive React.js UI components and optimized web performance across desktop and mobile.",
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
