import type { Metadata } from "next";
import Contact from "@/components/Contact";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Rahul Manchodi for React Native, React.js, Next.js, and TypeScript opportunities in Hyderabad or remote.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Get in Touch"
        title="Contact & Resume"
        description="Reach out directly via email, phone, LinkedIn, or copy a pre-formatted message draft."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />
      <Contact />
    </>
  );
}
