import {
  Barcode,
  BookOpenText,
  Boxes,
  BriefcaseBusiness,
  Calculator,
  ChartNoAxesCombined,
  CircleHelp,
  FileCheck2,
  FileText,
  Laptop,
  ReceiptText,
  ShoppingBasket,
  Store,
  Truck,
} from "lucide-react";
import type { MarketingCard, MarketingPageProps } from "@/components/marketing-page";

export const industryProfiles: Record<string, MarketingPageProps> = {
  retail: {
    eyebrow: "INDUSTRIES · RETAIL",
    title: "Keep every sale and shelf in the same picture.",
    description: "A sample retail workflow for billing, item records, stock visibility and customer details, brought together for the day-to-day.",
    highlights: ["Create clear customer invoices", "Keep item and stock details together", "Review sales and payment activity"],
    cards: [
      { title: "Counter-ready billing", description: "Illustrative invoice and point-of-sale flows for everyday transactions.", image: { src: "/assets/images/solutions-billing.webp", alt: "Invoice documents and business paperwork" } },
      { title: "Items in view", description: "Bring product details and inventory tracking into the same workspace.", image: { src: "/assets/images/solutions-inventory.webp", alt: "Inventory items organized on warehouse shelves" } },
      { title: "Customer records", description: "Keep business contacts and related transactions organised.", image: { src: "/assets/images/solutions-customers.webp", alt: "Business professional working with customer records" } },
    ],
  },
  "food-dining": {
    eyebrow: "INDUSTRIES · FOOD & DINING",
    title: "A clearer rhythm for busy counters.",
    description: "Explore an example workflow for quick sales, simple item management and end-of-day visibility for food and dining businesses.",
    highlights: ["Record counter sales", "Keep common items organised", "Review daily totals and payments"],
    cards: [
      { title: "Point-of-sale flow", description: "A sample counter interface designed to keep common actions close.", image: { src: "/assets/images/home-food-dining.webp", alt: "Food and dining business serving customers" } },
      { title: "Menu and item records", description: "Organise sellable items alongside their billing details.", image: { src: "/assets/images/industries-card-supermarkets.webp", alt: "Food products arranged on supermarket shelves" } },
      { title: "Daily review", description: "See illustrative sales and payment summaries in one place.", image: { src: "/assets/images/solutions-reports.webp", alt: "Business analytics charts displayed on a laptop" } },
    ],
  },
  wholesale: {
    eyebrow: "INDUSTRIES · WHOLESALE",
    title: "Connect purchases, parties and sales.",
    description: "A sample wholesale workspace that keeps party records, purchases, inventory and invoices connected in a single view.",
    highlights: ["Track purchase and sales records", "Keep party details organised", "Review inventory movement"],
    cards: [
      { title: "Party management", description: "Keep customer and supplier records easy to find.", image: { src: "/assets/images/solutions-customers.webp", alt: "Business professional working with customer records" } },
      { title: "Purchases and sales", description: "Bring purchase and sales entries into a consistent workflow.", image: { src: "/assets/images/industries-card-wholesale.webp", alt: "Wholesale goods organized for business sales" } },
      { title: "Stock visibility", description: "Review item quantities and movement in your workspace.", image: { src: "/assets/images/solutions-inventory.webp", alt: "Inventory items organized on warehouse shelves" } },
    ],
  },
  services: {
    eyebrow: "INDUSTRIES · SERVICES",
    title: "Keep service work and the numbers connected.",
    description: "Explore a considered workflow for service businesses to prepare invoices, record payments and review expenses.",
    highlights: ["Create service invoices", "Keep customer details nearby", "Review expenses and payments"],
    cards: [
      { title: "Invoice with context", description: "Keep service billing and customer details together.", image: { src: "/assets/images/home-service-team.webp", alt: "Service professionals working together" } },
      { title: "Payment tracking", description: "Record payment activity alongside business transactions.", image: { src: "/assets/images/solutions-sales.webp", alt: "Customer making a business purchase with a payment card" } },
      { title: "Expense review", description: "Bring common costs into a clearer business overview.", image: { src: "/assets/images/solutions-expenses.webp", alt: "Business expenses and financial paperwork" } },
    ],
  },
  pharmacy: {
    eyebrow: "INDUSTRIES · PHARMACY & WELLNESS",
    title: "A more organised view of everyday transactions.",
    description: "A frontend concept for item-led billing and inventory records in pharmacy and wellness businesses.",
    highlights: ["Keep item records together", "Review invoice details", "Bring stock and sales into view"],
    cards: [
      { title: "Item-first workspace", description: "Keep product information accessible during the billing flow.", image: { src: "/assets/images/industries-card-retail.webp", alt: "Retail products arranged for in-store sales" } },
      { title: "Clear invoices", description: "Prepare and review transaction details in one place.", image: { src: "/assets/images/solutions-billing.webp", alt: "Invoice documents and business paperwork" } },
      { title: "Business summaries", description: "See illustrative inventory and sales information together.", image: { src: "/assets/images/solutions-reports.webp", alt: "Business analytics charts displayed on a laptop" } },
    ],
  },
  hardware: {
    eyebrow: "INDUSTRIES · HARDWARE & MORE",
    title: "Keep a broad catalogue within reach.",
    description: "See how an illustrative workspace can bring item records, barcode-led workflows and stock tracking together.",
    highlights: ["Organise a wide item catalogue", "Use barcode-oriented workflows", "Review stock and sales together"],
    cards: [
      { title: "Catalogue organisation", description: "Keep item details and categories in a shared view.", image: { src: "/assets/images/industries-card-wholesale.webp", alt: "Hardware and wholesale stock organized for business" } },
      { title: "Barcode workflows", description: "A sample interface for finding and recording products.", image: { src: "/assets/images/industries-card-distributors.webp", alt: "Goods organized for distribution and inventory handling" } },
      { title: "Stock and sales", description: "Review illustrative quantities and transaction activity.", image: { src: "/assets/images/solutions-inventory.webp", alt: "Inventory items organized on warehouse shelves" } },
    ],
  },
};

export const solutionProfiles: Record<string, MarketingPageProps> = {
  "sell-bill": {
    eyebrow: "SOLUTIONS · SELL & BILL",
    title: "Make the sale, keep the details.",
    description: "Explore an illustrative billing and point-of-sale flow that keeps invoices, customer details and payment records together.",
    highlights: ["Prepare customer invoices", "Record sales and payments", "Keep customer details close"],
    cards: [
      { title: "Invoice generation", description: "Create clear invoice previews with business and item details.", image: { src: "/assets/images/solutions-billing.webp", alt: "Invoice documents and business paperwork" } },
      { title: "Point of sale", description: "Keep common sales actions easy to find in a sample counter workflow.", image: { src: "/assets/images/solutions-sales.webp", alt: "Customer making a business purchase with a payment card" } },
      { title: "Payment tracking", description: "Review payment status alongside the related transaction.", image: { src: "/assets/images/solutions-customers.webp", alt: "Business professional working with customer records" } },
    ],
  },
  "manage-stock": {
    eyebrow: "SOLUTIONS · MANAGE STOCK",
    title: "Bring your items and movement into view.",
    description: "A connected inventory concept for item records, purchase activity, barcode workflows and stock review.",
    highlights: ["Organise item records", "Review purchase activity", "See illustrative stock levels"],
    cards: [
      { title: "Item catalogue", description: "Keep descriptions, prices and item groups together.", image: { src: "/assets/images/solutions-inventory.webp", alt: "Inventory items organized on warehouse shelves" } },
      { title: "Purchase management", description: "Connect purchase entries to the items you manage.", image: { src: "/assets/images/solutions-purchases.webp", alt: "Purchase documents for business inventory" } },
      { title: "Barcode workflows", description: "Explore a sample workflow for identifying items quickly.", image: { src: "/assets/images/industries-card-distributors.webp", alt: "Goods organized for distribution and inventory handling" } },
    ],
  },
  accounts: {
    eyebrow: "SOLUTIONS · ACCOUNTS",
    title: "A more considered view of your business numbers.",
    description: "Bring sales, expenses, payments and financial summaries into one illustrative business workspace.",
    highlights: ["Review sales and expenses", "Keep payment records organised", "Explore financial summaries"],
    cards: [
      { title: "Expense tracking", description: "Record common business expenses in the workspace.", image: { src: "/assets/images/solutions-expenses.webp", alt: "Business expenses and financial paperwork" } },
      { title: "Financial reporting", description: "Explore sample summaries for everyday business activity.", image: { src: "/assets/images/solutions-reports.webp", alt: "Business analytics charts displayed on a laptop" } },
      { title: "Transaction context", description: "Keep records related to sales and purchases connected.", image: { src: "/assets/images/solutions-customers.webp", alt: "Business professional working with customer records" } },
    ],
  },
  tax: {
    eyebrow: "SOLUTIONS · GST & TAX",
    title: "Keep tax details close to the transactions.",
    description: "A frontend preview of GST-aware billing and tax summaries, using illustrative content only.",
    highlights: ["Review GST invoice details", "Explore tax summaries", "Keep transaction records organised"],
    cards: [
      { title: "GST billing", description: "See how tax details can appear within a sample invoice flow.", image: { src: "/assets/images/solutions-billing.webp", alt: "Invoice documents and business paperwork" } },
      { title: "GST reports", description: "Review illustrative summaries of business transaction data.", image: { src: "/assets/images/solutions-reports.webp", alt: "Business analytics charts displayed on a laptop" } },
      { title: "E-invoice workflows", description: "Explore a product concept for tax-related documentation.", image: { src: "/assets/images/resources-billing.webp", alt: "Billing documents and records for a business" } },
    ],
  },
};

export const resourceProfiles: Record<string, MarketingPageProps> = {
  "getting-started": {
    eyebrow: "RESOURCES · GETTING STARTED",
    title: "A simple way to explore the BOULT workspace.",
    description: "Use this guide to understand the sample journey through billing, inventory and business activity on this frontend concept.",
    highlights: ["Explore the homepage sections", "Try the feature tabs and FAQ", "Use the demo preview form"],
    cards: [
      { title: "Start with billing", description: "Explore the invoice and point-of-sale concepts.", image: { src: "/assets/images/resources-billing.webp", alt: "Billing documents and records for a business" } },
      { title: "Look through inventory", description: "See how item and purchase details are presented.", image: { src: "/assets/images/resources-inventory.webp", alt: "Business inventory organized for review" } },
      { title: "Review the numbers", description: "Browse the illustrative reporting and expense sections.", image: { src: "/assets/images/resources-reports.webp", alt: "Business reports and financial figures on a screen" } },
    ],
  },
  faqs: {
    eyebrow: "RESOURCES · FREQUENTLY ASKED QUESTIONS",
    title: "Helpful answers for exploring this preview.",
    description: "This frontend concept is an interface demonstration. No account, contact, payment or business data service is connected.",
    highlights: ["Forms are frontend-only", "Example figures are fictional", "No information is transmitted"],
    cards: [
      { title: "Can I create an account?", description: "No. The registration and login routes are visual previews and do not create or authenticate accounts.", image: { src: "/assets/images/resources-customers.webp", alt: "Business professional viewing customer information" } },
      { title: "Are demo requests sent?", description: "No. The demo form shows a clear confirmation that nothing was sent or saved.", image: { src: "/assets/images/resources-growth.webp", alt: "Business team discussing a growth plan" } },
      { title: "Is the sample business data real?", description: "No. All dashboard figures and interface records are illustrative examples.", image: { src: "/assets/images/resources-sales.webp", alt: "Business sales activity and transaction records" } },
    ],
    ctaLabel: "Open support",
    ctaHref: "/support",
  },
  "product-tour": {
    eyebrow: "RESOURCES · PRODUCT TOUR",
    title: "See the day come together.",
    description: "Explore the homepage walkthrough, interactive feature tabs and dashboard illustrations to get a feel for the BOULT concept.",
    highlights: ["Explore the sample dashboard", "Switch between feature tabs", "Review the business workflow"],
    cards: [
      { title: "Dashboard overview", description: "A visual summary of sales, stock and recent activity.", image: { src: "/assets/images/resources-reports.webp", alt: "Business reports and financial figures on a screen" } },
      { title: "Feature showcase", description: "Switch tabs to explore the frontend feature concepts.", image: { src: "/assets/images/resources-inventory.webp", alt: "Business inventory organized for review" } },
      { title: "Everyday access", description: "See the responsive desktop and mobile workspace artwork.", image: { src: "/assets/images/resources-growth.webp", alt: "Business team collaborating around a workspace" } },
    ],
  },
};

export const industriesList: MarketingCard[] = [
  { title: "Retail & fashion", description: "Sales, item records and stock visibility.", href: "/industries/retail", icon: Store },
  { title: "Food & dining", description: "Sample workflows for quick counter service.", href: "/industries/food-dining", icon: ShoppingBasket },
  { title: "Wholesale", description: "Purchases, parties and sales in one view.", href: "/industries/wholesale", icon: Truck },
  { title: "Service teams", description: "Invoices, expenses and customer details.", href: "/industries/services", icon: BriefcaseBusiness },
  { title: "Pharmacy & wellness", description: "Item-led billing and inventory concepts.", href: "/industries/pharmacy", icon: FileText },
  { title: "Hardware & more", description: "Catalogue and barcode-oriented workflows.", href: "/industries/hardware", icon: Barcode },
];

export const solutionsList: MarketingCard[] = [
  { title: "Sell & bill", description: "Invoices, point of sale and payment tracking.", href: "/solutions/sell-bill", icon: ReceiptText },
  { title: "Manage stock", description: "Items, purchases and inventory movement.", href: "/solutions/manage-stock", icon: Boxes },
  { title: "Accounts", description: "Expenses, transaction context and reports.", href: "/solutions/accounts", icon: Calculator },
  { title: "GST & tax", description: "Tax-aware billing and illustrative summaries.", href: "/solutions/tax", icon: FileCheck2 },
];

export const resourcesList: MarketingCard[] = [
  { title: "Getting started", description: "A short guide to exploring the interface.", href: "/resources/getting-started", icon: BookOpenText },
  { title: "Frequently asked questions", description: "Understand what this frontend preview includes.", href: "/resources/faqs", icon: CircleHelp },
  { title: "Product walkthrough", description: "Explore the sample workspace and feature tabs.", href: "/resources/product-tour", icon: Laptop },
];
