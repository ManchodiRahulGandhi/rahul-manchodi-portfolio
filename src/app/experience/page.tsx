import type { Metadata } from "next";
import Experience from "@/components/Experience";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Work history and role progression from Software Engineer Trainee to System Engineer at Worthit Consultancy Services and Goo Business.",
};

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Career Timeline"
        title="Work Experience"
        description="Production mobile and frontend engineering experience, including promotion to System Engineer and end-to-end delivery ownership."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Experience" }]}
      />
      <Experience />
    </>
  );
}
