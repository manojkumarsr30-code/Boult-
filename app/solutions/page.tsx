import type { Metadata } from "next";
import {
  Activity,
  Boxes,
  Calculator,
  ChartNoAxesCombined,
  FileCheck2,
  ReceiptText,
  ShoppingBasket,
  Truck,
  Users,
} from "lucide-react";
import { MarketingLandingPage } from "@/components/marketing-landing-page";
import { SolutionsHeroVisual } from "@/components/marketing-landing-visuals";

export const metadata: Metadata = { title: "Solutions | BOULT" };

export default function SolutionsPage() {
  return (
    <MarketingLandingPage
      eyebrow="COMPLETE BUSINESS SOLUTIONS"
      title="Everything Your Business Needs. All in One Place."
      description="Simplify everyday operations with connected business management solutions designed to help you work smarter."
      heroVisual={<SolutionsHeroVisual />}
      sectionEyebrow="OUR BUSINESS SOLUTIONS"
      sectionTitle="Simplify Every Part of Your Business."
      sectionDescription="Manage your everyday business activities with practical tools that bring important operations together."
      ctaHeading="One Platform. Smarter Business."
      ctaDescription="Simplify your business operations with connected solutions for billing, accounting, inventory, expenses and GST management — all in one place."
      cardColumns={4}
      cards={[
        { title: "Billing & Invoicing", description: "Explore clear invoice previews with customer, item and tax details.", href: "/solutions/sell-bill", icon: ReceiptText, image: { src: "/assets/images/solutions-billing.webp", alt: "Tax forms and a calculator arranged for reviewing business paperwork" } },
        { title: "Inventory Management", description: "Review sample item records, stock levels and inventory movement.", href: "/solutions/manage-stock", icon: Boxes, image: { src: "/assets/images/solutions-inventory.webp", alt: "Shelves of inventory stock in a warehouse" } },
        { title: "Sales Management", description: "Keep illustrative sales activity, invoices and payment records in view.", href: "/solutions/sell-bill", icon: Activity, image: { src: "/assets/images/solutions-sales.webp", alt: "Customer making an online purchase with a payment card" } },
        { title: "Purchase Management", description: "See how purchase entries can connect with the items you manage.", href: "/solutions/manage-stock", icon: ShoppingBasket, image: { src: "/assets/images/solutions-purchases.webp", alt: "Business paperwork being completed by hand" } },
        { title: "Customer Management", description: "Keep customer details close to related billing and transaction concepts.", href: "/solutions/accounts", icon: Users, image: { src: "/assets/images/solutions-customers.webp", alt: "Business professional working at a computer in a customer-support setting" } },
        { title: "Supplier Management", description: "Explore sample supplier records alongside purchase activity.", href: "/solutions/manage-stock", icon: Truck, image: { src: "/assets/images/solutions-suppliers.webp", alt: "Cargo containers moving through an international shipping port" } },
        { title: "Expense Management", description: "Review illustrative expense records in a business overview.", href: "/solutions/accounts", icon: Calculator, image: { src: "/assets/images/solutions-expenses.webp", alt: "Business paperwork being reviewed at a desk" } },
        { title: "Business Reports & Analytics", description: "See sample summaries designed to make business activity easier to review.", href: "/solutions/accounts", icon: ChartNoAxesCombined, image: { src: "/assets/images/solutions-reports.webp", alt: "Business analytics charts displayed on a laptop screen" } },
      ]}
    />
  );
}
