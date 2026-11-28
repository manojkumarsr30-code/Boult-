import type { Metadata } from "next";
import { AccountPage } from "@/components/account-page";

export const metadata: Metadata = { title: "Trial preview | BOULT" };

export default function TrialPage() {
  return <AccountPage view="trial" />;
}
