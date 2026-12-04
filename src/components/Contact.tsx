import Link from "next/link";
import { faqs, footerTags, nav, site } from "@/lib/content";
import { ContactForm } from "./ContactForm";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { SectionHeading, SmallHeading } from "./ui";

export function Contact() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
        <Reveal className="space-y-10">
          <div>
            <SmallHeading>Direct contact</SmallHeading>
            <ul className="mt-6 space-y-5">
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-pine text-gold">
                  <Icon name="mail" />
                </span>
                <a href={`mailto:${site.email}`} className="font-display text-2xl break-all hover:text-pine">
                  {site.email}
                </a>
              </li>
              <li className="flex items-center gap-4">
                <span className="grid h-12 w-12 shrink-0 place-items-center bg-pine text-gold">
                  <Icon name="pin" />
                </span>
                <span className="text-lg">{site.location}</span>
              </li>
            </ul>
          </div>

          <div className="border border-line bg-surface p-8">
            <SmallHeading>I regularly hear from</SmallHeading>
            <ul className="mt-5 space-y-3">
              {[
                "Search firms filling board seats",
                "Owners and investors in food retail",
                "Management teams facing a strategic decision",
                "Counsel seeking a retail industry expert",
                "Conference organizers looking for a keynote",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-pine" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={150}>
          <ContactForm />
        </Reveal>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section className="border-t border-line bg-surface py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.6fr]">
        <SectionHeading
          label="FAQ"
          title="Frequently asked questions"
          intro="Common questions from search firms, companies and counsel."
        />
        <Reveal className="divide-y divide-line border-y border-line">
          {faqs.map((f) => (
            <details key={f.q} className="group py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-pine transition group-open:rotate-45 group-open:bg-pine group-open:text-white">
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="pb-6 pr-14 text-muted">{f.a}</p>
            </details>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="bg-pine-deep text-white/70">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="font-display text-3xl text-white">
            {site.name}
          </Link>
          <p className="mt-1 text-xs uppercase tracking-[0.2em] text-gold">{site.tagline}</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed">
            Former CEO of Good Food Holdings and Shafer Vineyards. Board director, strategic adviser
            and expert witness for the retail and food industry.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Explore</p>
          <ul className="mt-4 space-y-2 text-sm">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-white">Contact</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-white">
                {site.email}
              </a>
            </li>
            <li>{site.location}</li>
          </ul>
          <p className="mt-6 text-xs uppercase tracking-[0.14em] text-white/50">Areas of expertise</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {footerTags.map((t) => (
              <li key={t} className="border border-white/15 px-3 py-1 text-xs">
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-2 px-5 py-6 text-xs sm:px-8">
          <p>
            © {site.year} {site.name}
          </p>
          <p>{site.location}</p>
        </div>
      </div>
    </footer>
  );
}
