import type { Metadata } from "next";
import { BriefcaseBusiness, Boxes, ShoppingBasket, Store, Truck } from "lucide-react";
import { MarketingLandingPage } from "@/components/marketing-landing-page";
import { IndustriesHeroVisual } from "@/components/marketing-landing-visuals";

export const metadata: Metadata = { title: "Industries | BOULT" };

export default function IndustriesPage() {
  return (
    <MarketingLandingPage
      eyebrow="BUSINESS TYPES WE SERVE"
      title="Every Business Has Its Own Way. BOULT Makes It Easier."
      description="From retail shops to wholesale businesses, BOULT helps different businesses manage their daily operations with better control and clarity."
      heroVisual={<IndustriesHeroVisual />}
      sectionEyebrow="BUILT FOR YOUR BUSINESS"
      sectionTitle="The Right Tools for Every Type of Business."
      sectionDescription="Explore how BOULT supports different business operations with practical management solutions."
      ctaHeading="Built for Every Industry"
      ctaDescription="Discover how Durozen helps different industries manage billing, inventory, purchases and daily business operations with greater clarity and control."
      cardActionLabel="Learn more"
      cards={[
        { title: "Retail Shops", description: "Explore a sample retail workflow for counter billing, item records and stock visibility.", href: "/industries/retail", icon: Store, image: { src: "/assets/images/industries-card-retail.webp", alt: "Retail owner helping a customer at a point-of-sale counter" } },
        { title: "Supermarkets", description: "See how everyday sales and product catalogues can fit into an organised sample workflow.", href: "/industries/retail", icon: ShoppingBasket, image: { src: "/assets/images/industries-card-supermarkets.webp", alt: "Wide supermarket aisle stocked with grocery products" } },
        { title: "Wholesale Businesses", description: "Bring party records, purchases, inventory and invoices into one example workflow.", href: "/industries/wholesale", icon: Boxes, image: { src: "/assets/images/industries-card-wholesale.webp", alt: "Boxes and pallet inventory arranged in a wholesale warehouse" } },
        { title: "Distributors", description: "Explore stock movement, purchase records and sales activity in a distribution-focused concept.", href: "/industries/wholesale", icon: Truck, image: { src: "/assets/images/industries-card-distributors.webp", alt: "Cargo ship transporting goods across a port" } },
        { title: "Small and Medium Businesses", description: "See practical workflow examples for service teams, invoices, expenses and customer details.", href: "/industries/services", icon: BriefcaseBusiness, image: { src: "/assets/images/industries-card-small-business.webp", alt: "Independent cafe tables outside a local business" } },
      ]}
    />
  );
}
