import type { Metadata } from "next";
import { ExpertSettings, ExpertWitness } from "@/components/sections";
import { CtaBand, PageHero } from "@/components/ui";
import { expert, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Expert witness",
  description:
    "Retail industry expert witness for federal litigation and commercial arbitration: industry practice, loyalty programs and rebuttal.",
};

export default function Page() {
  return (
    <>
      <PageHero
        label={expert.label}
        title={expert.title}
        intro={expert.intro}
        image={images.library}
      />
      <ExpertWitness />
      <ExpertSettings />
      <CtaBand title="Counsel looking for a retail industry expert?" body="Testimony history and a current expert CV are available on request. Get in touch to check availability." />
    </>
  );
}
