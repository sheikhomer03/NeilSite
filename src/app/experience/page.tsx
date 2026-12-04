import type { Metadata } from "next";
import { Credentials, Experience } from "@/components/sections";
import { CtaBand, PageHero } from "@/components/ui";
import { experience, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Founding CEO of Good Food Holdings, CEO of Shafer Vineyards and Senior Partner at McMillanDoolittle.",
};

export default function Page() {
  return (
    <>
      <PageHero
        label={experience.label}
        title={experience.title}
        image={images.aisleBright}
      />
      <Experience />
      <Credentials />
      <CtaBand />
    </>
  );
}
