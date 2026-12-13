import type { Metadata } from "next";
import About from "@/components/About";
import PageHeader from "@/components/PageHeader";

export const metadata: Metadata = {
  title: "About",
  description:
    "Engineering background, mobile & web focus pillars, and full-stack collaboration experience of Rahul Manchodi.",
};

export default function AboutPage() {
  return (
    <>
      <PageHeader
        eyebrow="About Me"
        title="React Native & Frontend Engineer"
        description="Building fast, resilient mobile and web products from component architecture through Google Play Store production releases."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
      />
      <About />
    </>
  );
}
