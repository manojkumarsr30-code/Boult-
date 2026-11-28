import type { Metadata } from "next";
import { MarketingPage } from "@/components/marketing-page";

export const metadata: Metadata = { title: "Privacy | BOULT" };

export default function PrivacyPage() {
  return (
    <MarketingPage
      eyebrow="SITE PREVIEW"
      title="Privacy information."
      description="This static frontend concept does not collect, store or transmit personal data. Forms are visual previews only and do not send their contents."
      highlights={["No backend is connected", "Form entries are not transmitted", "No account data is stored"]}
      cards={[
        { title: "Frontend-only forms", description: "Submitting a preview form only displays an explanatory message in your browser." },
        { title: "Illustrative content", description: "Sample business figures and interface records are fictional." },
        { title: "Production readiness", description: "A reviewed privacy policy is needed before connecting services or publishing data collection." },
      ]}
      ctaLabel="Visit support"
      ctaHref="/support"
    />
  );
}
