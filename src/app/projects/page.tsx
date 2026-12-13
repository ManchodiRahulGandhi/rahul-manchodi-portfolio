import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Projects from "@/components/Projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Production React Native, React.js, and Next.js case studies with architectural breakdowns.",
};

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Featured Work"
        title="Projects & Case Studies"
        description="Filter by platform and open any project's dedicated /projects/[id] route to inspect the engineering challenge, architecture, and outcome."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
      />
      <Projects />
    </>
  );
}
