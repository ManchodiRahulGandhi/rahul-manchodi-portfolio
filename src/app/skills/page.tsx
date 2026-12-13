import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Skills from "@/components/Skills";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Interactive technical stack covering React Native, React.js, Next.js, TypeScript, Redux Toolkit, GraphQL, Firebase, and backend tools.",
};

export default function SkillsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Technical Stack"
        title="Skills & Engineering Tools"
        description="Filter by category or highlight my daily production stack across mobile, web, state management, APIs, and store releases."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Skills" }]}
      />
      <Skills />
    </>
  );
}
