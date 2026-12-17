import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Code2,
  FolderGit2,
  GraduationCap,
  Layers,
  Mail,
  User,
} from "lucide-react";
import Hero from "@/components/Hero";
import ProjectExternalLinks from "@/components/ProjectExternalLinks";
import ProjectVisualPreview from "@/components/ProjectVisualPreview";
import Reveal from "@/components/Reveal";
import { PROJECTS } from "@/constants/portfolio";

const ROUTE_CARDS = [
  {
    href: "/about",
    title: "About & Engineering Focus",
    description: "Background, core engineering pillars, and full-stack collaboration.",
    icon: User,
  },
  {
    href: "/skills",
    title: "Technical Skills",
    description: "Interactive stack explorer covering React Native, Next.js, TypeScript, and APIs.",
    icon: Code2,
  },
  {
    href: "/experience",
    title: "Work Experience",
    description: "Promotion from Trainee to System Engineer at Worthit Consultancy + Goo Business.",
    icon: Briefcase,
  },
  {
    href: "/projects",
    title: "Projects & Case Studies",
    description: "Production mobile/web architectures with dedicated /projects/[id] deep dives.",
    icon: FolderGit2,
  },
  {
    href: "/education",
    title: "Education & Credentials",
    description: "B.Tech in ECE alongside Full Stack Java & Frontend Internship certifications.",
    icon: GraduationCap,
  },
  {
    href: "/contact",
    title: "Contact & Resume",
    description: "Direct email, phone, LinkedIn, GitHub, and instant message draft copy.",
    icon: Mail,
  },
];

export default function HomePage() {
  const featuredProjects = PROJECTS.slice(0, 2);

  return (
    <div>
      <Hero />

      {/* Featured Case Studies Preview */}
      <section className="border-t border-border-subtle py-16 sm:py-20">
        <div className="section-container">
          <Reveal delayMs={120}>
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
                  Selected Case Studies
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                  Production Highlights
                </h2>
              </div>

              <Link
                href="/projects"
                className="inline-flex self-start items-center gap-1.5 rounded-xl border border-border-subtle bg-surface px-4 py-2 text-xs font-semibold text-ink-primary transition-colors hover:border-border-hover hover:bg-surface-muted sm:self-auto"
              >
                <span>All {PROJECTS.length} Projects</span>
                <ArrowRight className="h-3.5 w-3.5 text-accent-ink" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-6 lg:grid-cols-2">
            {featuredProjects.map((project, index) => (
              <Reveal key={project.id} delayMs={180 + index * 130}>
                <article className="card-surface card-surface-hover flex h-full flex-col justify-between p-6">
                <div>
                  <div className="mb-5">
                    <ProjectVisualPreview type={project.visualType} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-lg bg-surface-muted px-2.5 py-1 text-xs font-semibold text-ink-secondary">
                      {project.platform}
                    </span>
                    <span className="rounded-full border border-accent-border bg-accent-soft px-2.5 py-0.5 text-[11px] font-semibold text-accent-ink">
                      {project.impactBadge}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-ink-primary">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-border-subtle pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-surface-muted px-2 py-0.5 text-[11px] font-medium text-ink-secondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <Link
                      href={`/projects/${project.id}`}
                      className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold text-accent-ink hover:underline"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Case Study</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <ProjectExternalLinks links={project.links} />
                  </div>
                </div>
              </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Explore Portfolio Routes */}
      <section className="border-t border-border-subtle py-16 sm:py-20">
        <div className="section-container">
          <Reveal delayMs={120}>
            <div className="mb-10">
              <p className="text-xs font-bold uppercase tracking-widest text-accent-ink">
                Explore Routes
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl">
                Navigate by Section
              </h2>
            </div>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ROUTE_CARDS.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.href} delayMs={140 + (index % 3) * 120}>
                  <Link
                    href={item.href}
                    className="card-surface card-surface-hover group flex h-full flex-col justify-between p-5"
                  >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-soft text-accent-ink">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="font-mono text-[11px] text-ink-muted">
                        {item.href}
                      </span>
                    </div>
                    <h3 className="mt-4 text-base font-bold text-ink-primary group-hover:text-accent-ink">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                      {item.description}
                    </p>
                  </div>

                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-accent-ink">
                    <span>Open page</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
