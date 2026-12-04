import type { Metadata } from "next";
import { Advisory } from "@/components/sections";
import { CtaBand, PageHero } from "@/components/ui";
import { advisory, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Advisory",
  description:
    "Strategic advice for retail and food companies: strategy and new concepts, acquisitions and investors, performance and leadership.",
};

export default function Page() {
  return (
    <>
      <PageHero
        label={advisory.label}
        title={advisory.title}
        intro={advisory.intro}
        image={images.meeting}
      />
      <Advisory />
      <CtaBand title="Facing a decision that will change your company's direction?" />
    </>
  );
}
