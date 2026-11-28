import type { Metadata } from "next";
import { AboutUsSection } from "@/components/about-us-section";

export const metadata: Metadata = {
  title: "About Us | BOULT",
  description:
    "Discover BOULT Business Systems, our mission, values and commitment to bringing everyday business workflows together.",
};

export default function AboutPage() {
  return (
    <main id="main">
      <AboutUsSection />
    </main>
  );
}
