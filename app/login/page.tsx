import type { Metadata } from "next";
import { AccountPage } from "@/components/account-page";

export const metadata: Metadata = { title: "Log in | BOULT" };

export default function LoginPage() {
  return <AccountPage view="login" />;
}
