import type { SVGProps } from "react";
import {
  ArrowLeftRight,
  Bell,
  BellRing,
  Code2,
  Coffee,
  Compass,
  Database,
  DatabaseZap,
  Gauge,
  GitBranch,
  Hammer,
  Link2,
  MonitorSmartphone,
  PlayCircle,
  Radio,
  Rows3,
  Send,
  ShieldCheck,
  Table2,
} from "lucide-react";

type IconProps = SVGProps<SVGSVGElement>;

function ReactLogoIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      className={`text-[#0891B2] dark:text-[#61DAFB] ${className ?? ""}`}
      {...props}
    >
      <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
    </svg>
  );
}

function NextJsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle
        cx="12"
        cy="12"
        r="10"
        fill="#000000"
        stroke="rgba(255,255,255,0.28)"
        strokeWidth="1"
      />
      <path
        d="M8.8 15.8V8.2l7.4 9.6"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 8.2v4.6"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
      />
    </svg>
  );
}

function TypeScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#3178C6" />
      <path
        d="M6.2 11.4h4.8M8.6 11.4v6.3"
        stroke="#FFFFFF"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M17.5 12.1c-.4-.4-1.1-.7-1.9-.7-1.1 0-1.8.6-1.8 1.4 0 .9.7 1.3 1.9 1.6 1.2.3 1.9.7 1.9 1.7 0 1-.8 1.7-2.1 1.7-.9 0-1.6-.3-2.1-.8"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function JavaScriptIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="3.5" fill="#F7DF1E" />
      <path
        d="M10.4 11.4v4.6c0 1.1-.6 1.7-1.6 1.7-.6 0-1.2-.2-1.5-.7"
        stroke="#111827"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <path
        d="M17.5 12.1c-.4-.4-1.1-.7-1.9-.7-1.1 0-1.8.6-1.8 1.4 0 .9.7 1.3 1.9 1.6 1.2.3 1.9.7 1.9 1.7 0 1-.8 1.7-2.1 1.7-.9 0-1.6-.3-2.1-.8"
        stroke="#111827"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function Html5Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 3h16l-1.5 15.6L12 21l-6.5-2.4L4 3z" fill="#E34F26" />
      <path
        d="M15.6 7.4H8.4l.4 3.6h6.4l-.4 4-2.8.9-2.8-.9-.2-1.8"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Css3Icon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 3h16l-1.5 15.6L12 21l-6.5-2.4L4 3z" fill="#1572B6" />
      <path
        d="M8.4 7.4h7.2l-.4 3.6h-4.4"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M15.2 11l-.4 4-2.8.9-2.8-.9-.2-1.8"
        stroke="#FFFFFF"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function TailwindIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C15.62 7.15 14.48 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.9 1.35.98 1 2.12 2.15 4.6 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.9-1.35C10.62 13.15 9.48 12 7 12z" />
    </svg>
  );
}

function MaterialUiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M2.5 5v9.8l4.5 2.6v-5.2L11.5 15l4.5-2.8v5.2l4.5-2.6V5l-9 5.2L2.5 5z"
        fill="#007FFF"
      />
      <path d="M16 17.4v3l4.5-2.6v-3L16 17.4z" fill="#0059B2" />
    </svg>
  );
}

function FirebaseIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M5.4 17.6L8.1 3.7c.1-.6.9-.8 1.2-.2l2.6 4.8-6.5 9.3z"
        fill="#FFA000"
      />
      <path d="M5.4 17.6l6.5-9.3 3.5 3.4-10 5.9z" fill="#F57C00" />
      <path
        d="M15.4 11.7l1.3-6.2c.1-.6.9-.7 1.2-.2l.8 12.3-6.7 3.9-6.6-3.9 10-5.9z"
        fill="#FFCA28"
      />
    </svg>
  );
}

function GoogleMapsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2.5a6.5 6.5 0 00-6.5 6.5c0 4.8 6.5 12.5 6.5 12.5s6.5-7.7 6.5-12.5A6.5 6.5 0 0012 2.5z"
        fill="#EA4335"
      />
      <circle cx="12" cy="9" r="2.6" fill="#FFFFFF" />
    </svg>
  );
}

function ReduxIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`text-[#764ABC] dark:text-[#A78BFA] ${className ?? ""}`}
      {...props}
    >
      <path d="M15.6 15.2c2.5-.6 4-2.1 3.6-3.6-.4-1.5-2.7-2.2-5.4-1.7-2.7.5-4.7 2-4.3 3.5" />
      <path d="M10.4 8.2c-1.8 1.8-2.3 3.9-1.1 5.1 1.2 1.2 3.5.7 5.3-1.1 1.8-1.8 2.3-3.9 1.1-5.1" />
      <path d="M9.6 15.8c1.9 1.8 4.2 2.2 5.3 1 1.1-1.2.4-3.5-1.5-5.3-1.9-1.8-4.2-2.2-5.3-1" />
      <circle cx="15.5" cy="6.8" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="19" cy="14" r="1.3" fill="currentColor" stroke="none" />
      <circle cx="6.2" cy="14.2" r="1.3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function GraphQlIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      className={`text-[#E10098] dark:text-[#F472B6] ${className ?? ""}`}
      {...props}
    >
      <polygon points="12,3.2 19.6,7.6 19.6,16.4 12,20.8 4.4,16.4 4.4,7.6" />
      <polygon points="12,3.2 19.6,16.4 4.4,16.4" />
      <circle cx="12" cy="3.2" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="19.6" cy="7.6" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="19.6" cy="16.4" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="20.8" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="4.4" cy="16.4" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="4.4" cy="7.6" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

function ApolloIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="10" fill="#311C87" />
      <path
        d="M8.5 16.5L12 7l3.5 9.5M9.6 14h4.8"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SpringBootIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <polygon
        points="12,2.5 20.2,7.25 20.2,16.75 12,21.5 3.8,16.75 3.8,7.25"
        fill="#6DB33F"
      />
      <path
        d="M12 7.5v4.5"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M8.8 9.6a4.5 4.5 0 106.4 0"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function PythonIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 2.5c-4.4 0-4.1 1.9-4.1 1.9v2h4.2v.6H6.2S3.5 6.7 3.5 11s2.4 4.1 2.4 4.1h1.4v-2s-.1-2.4 2.3-2.4h4.1s2.2 0 2.2-2.2V4.7S16.2 2.5 12 2.5zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
        fill="#3776AB"
      />
      <path
        d="M12 21.5c4.4 0 4.1-1.9 4.1-1.9v-2h-4.2v-.6h5.9s2.7.3 2.7-4-2.4-4.1-2.4-4.1h-1.4v2s.1 2.4-2.3 2.4h-4.1s-2.2 0-2.2 2.2v3.8s-.3 2.2 3.9 2.2zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
        fill="#FFD43B"
      />
    </svg>
  );
}

function FastApiIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="10" fill="#009688" />
      <path d="M13 6.2L8.4 13h3.6l-1 4.8L15.6 11H12l1-4.8z" fill="#FFFFFF" />
    </svg>
  );
}

function GitHubIcon({ className, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`text-[#181717] dark:text-[#F8FAFC] ${className ?? ""}`}
      {...props}
    >
      <path d="M12 2.5a9.5 9.5 0 00-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.3-1.2-3.3-1.2-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.2-.4-1.2.1-2.6 0 0 .8-.3 2.7 1a9.4 9.4 0 015 0c1.9-1.3 2.7-1 2.7-1 .5 1.4.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.7.9.7 1.9v2.8c0 .3.2.6.7.5A9.5 9.5 0 0012 2.5z" />
    </svg>
  );
}

function AndroidStudioIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M8 8.5L6.5 6M16 8.5L17.5 6"
        stroke="#3DDC84"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path d="M4.5 16.5a7.5 7.5 0 0115 0H4.5z" fill="#3DDC84" />
      <circle cx="9.2" cy="13.2" r="1" fill="#0F172A" />
      <circle cx="14.8" cy="13.2" r="1" fill="#0F172A" />
    </svg>
  );
}

function GooglePlayIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4.5 3.6c-.3.3-.5.8-.5 1.4v14c0 .6.2 1.1.5 1.4l.1.1 7.8-7.8v-.2L4.6 3.5l-.1.1z" fill="#00D2FF" />
      <path d="M15 15.1l-2.6-2.6v-.2L15 9.7l.1.1 3.1 1.8c.9.5.9 1.3 0 1.8l-3.1 1.8-.1-.1z" fill="#FFC900" />
      <path d="M15.1 15l-2.7-2.7-7.9 7.9c.3.3.8.3 1.4 0l9.2-5.2z" fill="#FF3A44" />
      <path d="M15.1 9L5.9 3.8c-.6-.3-1.1-.3-1.4 0l7.9 7.9L15.1 9z" fill="#00F076" />
    </svg>
  );
}

function VsCodeIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M17 3l4 2v14l-4 2-7.5-7.2L5 17.3 3.5 16l4-4-4-4L5 6.7l4.5 3.5L17 3z"
        fill="#007ACC"
      />
      <path d="M17 7.5L11.8 12 17 16.5v-9z" fill="#005A9E" />
    </svg>
  );
}

function coloredLucide(
  Icon: React.ComponentType<IconProps>,
  colorClass: string
): React.ComponentType<IconProps> {
  return function ColoredLucideIcon({ className, ...props }: IconProps) {
    return <Icon className={`${colorClass} ${className ?? ""}`} {...props} />;
  };
}

const SKILL_ICON_MAP: Record<string, React.ComponentType<IconProps>> = {
  // Frontend & Web
  "React.js": ReactLogoIcon,
  "Next.js": NextJsIcon,
  TypeScript: TypeScriptIcon,
  "JavaScript (ES6+)": JavaScriptIcon,
  HTML5: Html5Icon,
  CSS3: Css3Icon,
  "Tailwind CSS": coloredLucide(TailwindIcon, "text-[#06B6D4]"),
  "Material UI": MaterialUiIcon,
  "Responsive Design": coloredLucide(MonitorSmartphone, "text-[#6366F1]"),

  // Mobile Development
  "React Native CLI": ReactLogoIcon,
  NativeWind: coloredLucide(TailwindIcon, "text-[#0EA5E9]"),
  "React Navigation": coloredLucide(Compass, "text-[#8B5CF6]"),
  "Firebase Auth": coloredLucide(ShieldCheck, "text-[#F59E0B]"),
  "Firebase Cloud Messaging (FCM)": coloredLucide(BellRing, "text-[#F97316]"),
  "Firebase Firestore": FirebaseIcon,
  Notifee: coloredLucide(Bell, "text-[#EC4899]"),
  "Deep Linking": coloredLucide(Link2, "text-[#10B981]"),
  "Google Maps": GoogleMapsIcon,

  // State, APIs & Performance
  "Redux Toolkit": ReduxIcon,
  GraphQL: GraphQlIcon,
  "Apollo Client": ApolloIcon,
  "REST APIs": coloredLucide(ArrowLeftRight, "text-[#14B8A6]"),
  "List Virtualization": coloredLucide(Rows3, "text-[#3B82F6]"),
  "Streaming Data Fetching": coloredLucide(Radio, "text-[#06B6D4]"),
  "HLS (M3U8) Streaming": coloredLucide(PlayCircle, "text-[#EF4444]"),
  "Performance Optimization": coloredLucide(Gauge, "text-[#F59E0B]"),

  // Backend & Databases
  Java: coloredLucide(Coffee, "text-[#E76F00]"),
  "Spring Boot": SpringBootIcon,
  Python: PythonIcon,
  FastAPI: FastApiIcon,
  PostgreSQL: coloredLucide(Database, "text-[#336791] dark:text-[#60A5FA]"),
  MySQL: coloredLucide(DatabaseZap, "text-[#00758F] dark:text-[#38BDF8]"),
  "SQL (Queries, Joins, CRUD)": coloredLucide(Table2, "text-[#8B5CF6]"),

  // Tools & Release Management
  Git: coloredLucide(GitBranch, "text-[#F05032]"),
  GitHub: GitHubIcon,
  Postman: coloredLucide(Send, "text-[#FF6C37]"),
  "Android Studio": AndroidStudioIcon,
  Gradle: coloredLucide(Hammer, "text-[#0284C7] dark:text-[#38BDF8]"),
  "Google Play Console (AAB)": GooglePlayIcon,
  "VS Code": VsCodeIcon,
};

export function SkillIcon({
  skill,
  className = "h-4 w-4 shrink-0",
}: {
  skill: string;
  className?: string;
}) {
  const Icon = SKILL_ICON_MAP[skill] ?? Code2;
  return <Icon aria-hidden="true" className={className} />;
}
