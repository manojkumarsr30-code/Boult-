import type { Metadata } from "next";
import {
  Activity,
  Boxes,
  ChartNoAxesCombined,
  ClipboardList,
  ReceiptText,
  ShoppingBasket,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { MarketingLandingPage } from "@/components/marketing-landing-page";
import { CompareHeroVisual } from "@/components/marketing-landing-visuals";

export const metadata: Metadata = { title: "Compare | BOULT" };

const comparisonRows: Array<{
  category: string;
  icon: LucideIcon;
  traditional: string;
  boult: string;
}> = [
  { category: "Billing", icon: ReceiptText, traditional: "Paper invoices and manually added totals.", boult: "Illustrative digital billing and organised invoice records." },
  { category: "Inventory Management", icon: Boxes, traditional: "Stock notes updated and checked by hand.", boult: "Structured item records and sample stock views." },
  { category: "Sales Records", icon: Activity, traditional: "Sales entries kept in separate registers.", boult: "Illustrative sales activity gathered in one view." },
  { category: "Purchase Records", icon: ShoppingBasket, traditional: "Purchase notes reviewed separately from items.", boult: "Sample purchase records shown alongside inventory." },
  { category: "Customer Records", icon: Users, traditional: "Contact details maintained in separate lists.", boult: "Customer details connected with billing concepts." },
  { category: "Business Reports", icon: ChartNoAxesCombined, traditional: "Totals compiled manually for review.", boult: "Illustrative summaries organised for review." },
  { category: "Daily Operations", icon: ClipboardList, traditional: "Switching between papers and separate tools.", boult: "A sample workspace bringing key workflows together." },
];

function ComparisonTable() {
  return (
    <div className="comparison-table-wrap">
      <table className="comparison-table">
        <thead>
          <tr>
            <th scope="col">Business activity</th>
            <th scope="col">Traditional Methods</th>
            <th scope="col">BOULT Business System</th>
          </tr>
        </thead>
        <tbody>
          {comparisonRows.map(({ category, icon: Icon, traditional, boult }) => (
            <tr key={category}>
              <th scope="row"><Icon size={18} strokeWidth={1.7} aria-hidden="true" /><span>{category}</span></th>
              <td><span className="comparison-cell-label">Traditional Methods</span>{traditional}</td>
              <td><span className="comparison-cell-label">BOULT Business System</span>{boult}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="comparison-note">This is an illustrative workflow comparison, not a feature guarantee or measured outcome claim.</p>
    </div>
  );
}

export default function ComparePage() {
  return (
    <MarketingLandingPage
      eyebrow="A SMARTER WAY TO MANAGE"
      title="Move Beyond Manual Business Management."
      description="Discover the difference between traditional business management and a more organised digital approach with BOULT."
      heroVisual={<CompareHeroVisual />}
      sectionEyebrow="SEE THE DIFFERENCE"
      sectionTitle="Traditional Methods vs Smarter Management."
      sectionDescription="Compare common workflow patterns with the organised digital workspace concept shown in this BOULT preview."
      ctaHeading="Choose the Smarter Way to Manage"
      ctaDescription="See how Durozen brings essential business tools together, helping you simplify workflows, improve visibility and manage operations more efficiently."
      cards={[]}
      sectionContent={<ComparisonTable />}
    />
  );
}
