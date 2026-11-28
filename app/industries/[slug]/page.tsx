import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industryProfiles } from "@/components/marketing-content";
import { MarketingPage } from "@/components/marketing-page";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return Object.keys(industryProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const profile = industryProfiles[slug];
  return { title: profile ? `${profile.eyebrow.split(" · ")[1]} | BOULT` : "Industries | BOULT" };
}

export default async function IndustryPage({ params }: Props) {
  const { slug } = await params;
  const profile = industryProfiles[slug];
  if (!profile) notFound();
  return <MarketingPage {...profile} cardMotion="industries" />;
}
