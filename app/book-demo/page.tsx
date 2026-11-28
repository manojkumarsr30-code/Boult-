import type { Metadata } from "next";
import { AccountPage } from "@/components/account-page";

export const metadata: Metadata = { title: "Book a demo | BOULT" };

export default function BookDemoPage() {
  return <AccountPage view="demo" />;
}
