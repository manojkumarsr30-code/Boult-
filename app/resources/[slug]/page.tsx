import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { resourceProfiles } from "@/components/marketing-content";
import { MarketingPage } from "@/components/marketing-page";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(resourceProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const profile = resourceProfiles[slug];
  return { title: profile ? `${profile.eyebrow.split(" · ")[1]} | BOULT` : "Resources | BOULT" };
}

export default async function ResourcePage({ params }: Props) {
  const { slug } = await params;
  const profile = resourceProfiles[slug];
  if (!profile) notFound();
  return <MarketingPage {...profile} cardMotion="resources" />;
}
