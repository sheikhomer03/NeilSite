import type { Metadata } from "next";
import Link from "next/link";
import { Contact, Faq } from "@/components/Contact";
import { Reveal } from "@/components/Reveal";
import { DarkBackdrop } from "@/components/ui";
import { contact } from "@/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Neil Stern about board searches, advisory work, expert engagements or speaking.",
};

// The contact page has its own look: a dark page set in a modern sans-serif (Manrope).
const headingStyle =
  "[&_:is(h1,h2)]:font-modern [&_:is(h1,h2)]:font-bold [&_:is(h1,h2)]:tracking-[-0.03em] [&_h3]:font-modern";

export default function Page() {
  return (
    <div className={`bg-[#0b0b0d] font-modern text-white ${headingStyle}`}>
      <section className="relative overflow-hidden">
        <DarkBackdrop />
        <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:pb-28 lg:pt-48">
          <Reveal>
            <nav aria-label="Breadcrumb" className="mb-10 text-sm text-white/50">
              <Link href="/" className="transition hover:text-white">
                Home
              </Link>
              <span className="mx-2">/</span>
              <span className="text-white/80">Contact</span>
            </nav>
          </Reveal>
          <Reveal delay={80}>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-white/75">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/60 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
              </span>
              Contact
            </p>
          </Reveal>
          <Reveal delay={160}>
            <h1 className="mt-7 text-6xl leading-none sm:text-7xl lg:text-8xl">{contact.title}</h1>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/60">{contact.body}</p>
          </Reveal>
        </div>
      </section>
      <Contact />
      <Faq />
    </div>
  );
}
