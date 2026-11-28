import type { Metadata } from "next";
import {
  Activity,
  Boxes,
  ChartNoAxesCombined,
  ReceiptText,
  ShoppingBasket,
  Users,
} from "lucide-react";
import { MarketingLandingPage } from "@/components/marketing-landing-page";
import { ResourcesHeroVisual } from "@/components/marketing-landing-visuals";

export const metadata: Metadata = { title: "Resources | BOULT" };

export default function ResourcesPage() {
  return (
    <MarketingLandingPage
      eyebrow="BUSINESS KNOWLEDGE HUB"
      title="Everything You Need to Run Your Business Smarter."
      description="Explore practical guides, useful business insights, and helpful resources to improve your everyday business operations."
      heroVisual={<ResourcesHeroVisual />}
      sectionEyebrow="EXPLORE OUR RESOURCES"
      sectionTitle="Knowledge That Moves Your Business Forward."
      sectionDescription="Discover practical information and useful guidance to help you manage your business with confidence."
      ctaHeading="Knowledge That Moves Your Business Forward"
      ctaDescription="Explore helpful resources, practical insights and product guidance to understand how Durozen can support your everyday business activities."
      cardColumns={3}
      cardActionLabel="View resource"
      cards={[
        { title: "Billing & Invoicing Guides", description: "Start with the existing getting-started guide to explore illustrative billing and invoice workflows.", href: "/resources/getting-started", icon: ReceiptText, image: { src: "/assets/images/resources-billing.webp", alt: "Handwritten business notes in a notebook" } },
        { title: "Inventory Management Tips", description: "Explore the existing guide to see how item and stock concepts are presented.", href: "/resources/getting-started", icon: Boxes, image: { src: "/assets/images/resources-inventory.webp", alt: "Fresh grocery products arranged on a supermarket display" } },
        { title: "Sales & Purchase Insights", description: "Take the product tour through sample sales, purchase and item views.", href: "/resources/product-tour", icon: ShoppingBasket, image: { src: "/assets/images/resources-sales.webp", alt: "Customers sharing coffee at a cafe table" } },
        { title: "Customer Management Guides", description: "Browse the product tour for examples of customer details within sample workflows.", href: "/resources/product-tour", icon: Users, image: { src: "/assets/images/resources-customers.webp", alt: "Business team discussing a customer-focused plan" } },
        { title: "Business Reports", description: "See illustrative report and dashboard views in the existing product walkthrough.", href: "/resources/product-tour", icon: ChartNoAxesCombined, image: { src: "/assets/images/resources-reports.webp", alt: "Business news pages arranged for reading and reference" } },
        { title: "Business Growth Tips", description: "Use the getting-started guide to explore practical examples across everyday business tasks.", href: "/resources/getting-started", icon: Activity, image: { src: "/assets/images/resources-growth.webp", alt: "Business team reviewing plans together around a table" } },
      ]}
    />
  );
}
