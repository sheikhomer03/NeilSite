import type { Metadata } from "next";
import { Contact, Faq } from "@/components/Contact";
import { PageHero } from "@/components/ui";
import { contact, images } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Neil Stern about board searches, advisory work, expert engagements or speaking.",
};

export default function Page() {
  return (
    <>
      <PageHero label="Contact" title={contact.title} intro={contact.body} image={images.handshake} />
      <Contact />
      <Faq />
    </>
  );
}
