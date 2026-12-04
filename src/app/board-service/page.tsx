import type { Metadata } from "next";
import { BoardService } from "@/components/sections";
import { CtaBand, PageHero } from "@/components/ui";
import { board, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Board service",
  description:
    "Board service: M&A, multi-banner operations and governance experience across grocery, distribution and logistics.",
};

export default function Page() {
  return (
    <>
      <PageHero
        label={board.label}
        title={board.title}
        intro={board.intro}
        image={images.office}
      />
      <BoardService />
      <CtaBand
        title="Considering me for a board role?"
        body="Tell me about the board, the committee and the timing, and I will reply directly. Search firms are welcome."
      />
    </>
  );
}
