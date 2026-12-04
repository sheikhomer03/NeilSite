import type { Metadata } from "next";
import { PageHero, ButtonLink } from "@/components/ui";
import { images } from "@/lib/content";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <>
      <PageHero
        label="Page not found"
        title="That page doesn't exist"
        intro="The link may be out of date. Try the home page or one of the sections in the menu."
        image={images.produce}
      />
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <ButtonLink href="/" variant="pine">
          Back to home
        </ButtonLink>
      </div>
    </>
  );
}
