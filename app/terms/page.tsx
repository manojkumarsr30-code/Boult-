import type { Metadata } from "next";
import { MarketingPage } from "@/components/marketing-page";

export const metadata: Metadata = { title: "Terms | BOULT" };

export default function TermsPage() {
  return (
    <MarketingPage
      eyebrow="SITE PREVIEW"
      title="Terms of use."
      description="This is a non-production frontend concept for demonstration. It is not connected to a live billing, accounting or business service."
      highlights={["Illustrative frontend content", "No live business operations", "No connected service or account"]}
      cards={[
        { title: "Preview only", description: "The interface and example values are for demonstration and should not be used for business records." },
        { title: "No service operation", description: "Login, registration, demo and business features do not connect to a backend." },
        { title: "Before production use", description: "Reviewed terms and operational policies are needed before launching a live service." },
      ]}
      ctaLabel="Visit support"
      ctaHref="/support"
    />
  );
}
