import type { Metadata } from "next";
import Education from "@/components/Education";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Education & Credentials",
  description:
    "Bachelor of Technology in ECE alongside Full Stack Java and React.js internship credentials.",
};

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Education & Credentials"
        title="Academic Background & Training"
        description="Engineering degree and hands-on industry training spanning Java full-stack fundamentals and React frontend development."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Education" }]}
      />
      <Education />
    </>
  );
}
