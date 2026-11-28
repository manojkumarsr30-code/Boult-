import type { Metadata } from "next";
import { MarketingLandingPage } from "@/components/marketing-landing-page";
import { FeaturesHeroVisual } from "@/components/marketing-landing-visuals";

export const metadata: Metadata = { title: "Features | BOULT" };

export default function FeaturesPage() {
  return (
    <MarketingLandingPage
      eyebrow="POWERFUL FEATURES"
      title="Smart Features. Simpler Business Management."
      description="Discover the tools that help you manage billing, stock, transactions, and business performance with confidence."
      heroVisual={<FeaturesHeroVisual />}
      sectionEyebrow="EXPLORE BOULT FEATURES"
      sectionTitle="Everything Working Together for Your Business."
      sectionDescription="Explore the features that make everyday business management more organised and efficient."
      ctaHeading="Everything Your Business Needs"
      ctaDescription="Explore powerful features designed to make everyday business easier, from seamless invoicing and inventory tracking to reporting and financial management."
      cards={[
        { title: "Fast Billing", description: "Explore an invoice preview with customer, item and tax details close at hand.", href: "/solutions/sell-bill?from=features", image: { src: "/assets/images/solutions-billing.webp", alt: "Invoice documents and business paperwork" } },
        { title: "Real-Time Inventory Tracking", description: "Review illustrative item records and stock views in one place.", href: "/solutions/manage-stock?from=features", image: { src: "/assets/images/solutions-inventory.webp", alt: "Inventory items organized on warehouse shelves" } },
        { title: "Sales & Purchase Management", description: "See sample sales and purchase activity alongside related items.", href: "/solutions/sell-bill?from=features", image: { src: "/assets/images/solutions-purchases.webp", alt: "Purchase documents for business inventory" } },
        { title: "Customer & Supplier Records", description: "Explore contact records connected to example business workflows.", href: "/solutions/accounts?from=features", image: { src: "/assets/images/solutions-customers.webp", alt: "Business professional working with customer records" } },
        { title: "Expense Tracking", description: "Review illustrative expense entries as part of a business overview.", href: "/solutions/accounts?from=features", image: { src: "/assets/images/solutions-expenses.webp", alt: "Business expenses and financial paperwork" } },
        { title: "Reports & Analytics", description: "See sample summaries and reporting views for everyday activity.", href: "/solutions/accounts?from=features", image: { src: "/assets/images/solutions-reports.webp", alt: "Business analytics charts displayed on a laptop" } },
        { title: "Business Performance Monitoring", description: "Use visual sample indicators to scan the business activity shown in the preview.", href: "/solutions/accounts?from=features", image: { src: "/assets/images/home-why-business-team.webp", alt: "Business team reviewing work together" } },
      ]}
    />
  );
}
