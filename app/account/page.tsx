import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccountPage, type AccountView } from "@/components/account-page";

type AccountRouteProps = {
  searchParams: Promise<{ view?: string }>;
};

function isAccountView(view: string | undefined): view is AccountView {
  return view === "demo" || view === "trial" || view === "login";
}

export async function generateMetadata({ searchParams }: AccountRouteProps): Promise<Metadata> {
  const { view } = await searchParams;
  const titles: Record<AccountView, string> = {
    demo: "Book a BOULT demo",
    trial: "Start with a clearer view",
    login: "Log in to BOULT",
  };
  return {
    title: isAccountView(view) ? `${titles[view]} | BOULT` : "BOULT workspace preview",
  };
}

export default async function AccountRoute({ searchParams }: AccountRouteProps) {
  const { view } = await searchParams;
  if (!isAccountView(view)) redirect("/");
  return <AccountPage view={view} />;
}
