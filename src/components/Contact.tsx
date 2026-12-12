import Link from "next/link";
import { faqs, footerTags, nav, site } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { Eyebrow, SectionHeading, SmallHeading } from "./ui";

export function Contact() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal from="left" className="space-y-8">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <SmallHeading light>Direct contact</SmallHeading>
            <ul className="mt-6 space-y-5">
              <li className="flex items-center gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black sm:h-12 sm:w-12">
                  <Icon name="mail" />
                </span>
                <a href={`mailto:${site.email}`} className="min-w-0 text-[0.95rem] font-semibold [overflow-wrap:anywhere] text-white transition hover:text-gold min-[380px]:text-lg sm:text-xl">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-white/15 text-white sm:h-12 sm:w-12">
                  <Icon name="pin" />
                </span>
                <span className="text-base text-white/80 sm:text-lg">{site.location}</span>
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <SmallHeading light>I regularly hear from</SmallHeading>
            <ul className="mt-5 space-y-3 text-white/75">
              {[
                "Search firms filling board seats",
                "Owners and investors in food retail",
                "Management teams facing a strategic decision",
                "Counsel seeking a retail industry expert",
                "Conference organizers looking for a keynote",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-white" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={150} from="right">
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="border-t border-white/10 bg-[#0a0a0a] py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          label="FAQ"
          title="Frequently asked questions"
          intro="Common questions from search firms, companies and counsel."
          light
        />
        <Reveal className="space-y-3">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-white/10 bg-white/[0.03] px-5 transition open:bg-white/[0.06] sm:px-6"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-base font-semibold sm:gap-6 sm:text-lg text-white [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-white/20 text-white transition group-open:rotate-45 group-open:bg-white group-open:text-black">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="pb-6 text-white/60 sm:pr-14">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  const links = [{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }];

  return (
    <footer className="relative bg-[#111113] text-white/60">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/45 to-transparent" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_50%_60%_at_85%_0%,rgba(228,223,213,0.06),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Signature and contact card */}
        <div className="grid gap-10 py-16 lg:grid-cols-[1.15fr_1fr] lg:items-center lg:gap-20 lg:py-20">
          <Reveal>
            <Link href="/" className="font-display text-4xl text-white transition hover:text-gold sm:text-5xl">
              {site.name}
            </Link>
            <p className="mt-3 text-[0.68rem] uppercase tracking-[0.24em] text-gold">{site.tagline}</p>
            <p className="mt-7 max-w-lg text-[0.95rem] leading-relaxed">
              Former CEO of Good Food Holdings and Shafer Vineyards. Board director, strategic adviser
              and expert witness for the retail and food industry.
            </p>
          </Reveal>

          <Reveal delay={120} className="border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-black/30 sm:p-8">
            <Eyebrow light>Contact</Eyebrow>
            <a
              href={`mailto:${site.email}`}
              className="group mt-5 flex items-center justify-between gap-4 border-b border-white/15 pb-5 transition hover:border-gold/60"
            >
              <span className="min-w-0 font-display text-[1.35rem] text-white [overflow-wrap:anywhere] min-[380px]:text-2xl sm:text-[1.75rem]">
                {site.email}
              </span>
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition duration-300 group-hover:bg-gold">
                <Icon name="arrow" className="h-4 w-4 -rotate-45 transition duration-300 group-hover:rotate-0" />
              </span>
            </a>
            <p className="mt-5 flex items-center gap-2.5 text-sm">
              <Icon name="pin" className="h-4 w-4 shrink-0 text-gold" />
              {site.location}
            </p>
          </Reveal>
        </div>

        <div className="h-px bg-white/10" />

        {/* Navigation and expertise */}
        <div className="grid gap-10 py-10 lg:grid-cols-[1.15fr_1fr] lg:gap-20 lg:py-12">
          <nav aria-label="Footer">
            <Eyebrow light>Explore</Eyebrow>
            <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3 text-sm sm:grid-cols-4">
              {links.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className="relative pb-1 transition after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <Eyebrow light>Areas of expertise</Eyebrow>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-3 text-sm min-[400px]:grid-cols-2 sm:grid-cols-3 lg:grid-cols-2">
              {footerTags.map((t) => (
                <li key={t} className="flex items-center gap-3">
                  <span aria-hidden="true" className="h-1 w-1 shrink-0 rotate-45 bg-gold/70" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs tracking-wide text-white/40 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>
            © {site.year} {site.name}
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
