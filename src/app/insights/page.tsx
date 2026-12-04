import type { Metadata } from "next";
import { Insights } from "@/components/sections";
import { CtaBand, PageHero } from "@/components/ui";
import { insights, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Books, articles and keynotes on retail and the food industry by Neil Stern.",
};

export default function Page() {
  return (
    <>
      <PageHero
        label={insights.label}
        title={insights.title}
        intro={insights.intro}
        image={images.keynote}
      />
      <Insights />
      <CtaBand title="Looking for a keynote speaker?" body="I speak on the future of retail, food retail trends, format innovation and private label." />
    </>
  );
}
