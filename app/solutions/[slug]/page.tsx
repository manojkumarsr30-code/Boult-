import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { solutionProfiles } from "@/components/marketing-content";
import { MarketingPage } from "@/components/marketing-page";

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export function generateStaticParams() {
  return Object.keys(solutionProfiles).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const profile = solutionProfiles[slug];
  return { title: profile ? `${profile.eyebrow.split(" · ")[1]} | BOULT` : "Solutions | BOULT" };
}

export default async function SolutionPage({ params, searchParams }: Props) {
  const [{ slug }, { from }] = await Promise.all([params, searchParams]);
  const profile = solutionProfiles[slug];
  if (!profile) notFound();
  return <MarketingPage {...profile} cardMotion={from === "features" ? "features" : "solutions"} />;
}
