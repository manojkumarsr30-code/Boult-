import type { Metadata } from "next";
import { BookOpenText, CircleHelp, Mail, MessageSquareText } from "lucide-react";
import { MarketingPage } from "@/components/marketing-page";

export const metadata: Metadata = { title: "Support | BOULT" };

export default function SupportPage() {
  return (
    <MarketingPage
      eyebrow="SUPPORT"
      title="Find the right place to keep exploring."
      description="This BOULT frontend concept has no connected support desk or contact service. Browse the sample resources or open the demo page to see the frontend-only form."
      highlights={["Browse the sample help resources", "See preview limitations clearly", "No message is sent or saved"]}
      cards={[
        { title: "Frequently asked questions", description: "Read about account previews, demo forms and illustrative business data.", href: "/resources/faqs", icon: CircleHelp },
        { title: "Getting started", description: "Explore how to move through the sample workspace and homepage interactions.", href: "/resources/getting-started", icon: BookOpenText },
        { title: "Book a demo preview", description: "Open the illustrative form. It will not transmit or store information.", href: "/book-demo", icon: MessageSquareText },
        { title: "Contact service status", description: "No email address or external support service is configured in this frontend project.", icon: Mail },
      ]}
      ctaLabel="Open demo preview"
    />
  );
}
