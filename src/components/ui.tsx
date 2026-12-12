import Link from "next/link";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-[0.7rem] font-semibold uppercase tracking-[0.14em] sm:text-xs sm:tracking-[0.18em] ${
        light ? "text-gold" : "text-brass"
      }`}
    >
      <span className={`h-px w-6 shrink-0 sm:w-8 ${light ? "bg-gold" : "bg-brass"}`} />
      {children}
    </p>
  );
}

export function SectionHeading({
  label,
  title,
  intro,
  light = false,
}: {
  label: string;
  title: string;
  intro?: string;
  light?: boolean;
}) {
  return (
    <Reveal className="max-w-3xl">
      <Eyebrow light={light}>{label}</Eyebrow>
      <h2 className={`mt-4 text-4xl leading-[1.1] sm:text-5xl ${light ? "text-white" : "text-ink"}`}>
        {title}
      </h2>
      {intro && <p className={`mt-5 text-lg ${light ? "text-white/75" : "text-muted"}`}>{intro}</p>}
    </Reveal>
  );
}

export function SmallHeading({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <h3
      className={`font-sans text-sm font-semibold uppercase tracking-[0.14em] ${
        light ? "text-gold" : "text-brass"
      }`}
    >
      {children}
    </h3>
  );
}

/**
 * Professional dark background used behind heroes and bands: a deep graphite
 * gradient, a soft light glow and a faint architectural grid.
 */
export function DarkBackdrop({ glow = "right" }: { glow?: "left" | "right" }) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute inset-0 bg-gradient-to-br from-[#16171a] via-[#0d0d0f] to-[#060607]" />
      <div
        className={`absolute inset-0 ${
          glow === "right"
            ? "bg-[radial-gradient(ellipse_70%_60%_at_80%_10%,rgba(228,223,213,0.10),transparent_70%)]"
            : "bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,rgba(228,223,213,0.10),transparent_70%)]"
        }`}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black,transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </div>
  );
}

/** Dark banner at the top of every inner page. */
export function PageHero({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-pine-deep text-white">
      <DarkBackdrop />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:pb-28 lg:pt-48">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-10 text-sm text-white/50">
            <Link href="/" className="transition hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/85">{label}</span>
          </nav>
        </Reveal>
        <Reveal delay={80}>
          <Eyebrow light>{label}</Eyebrow>
        </Reveal>
        <Reveal delay={160}>
          <h1 className="mt-6 max-w-4xl text-5xl leading-[1.04] sm:text-6xl lg:text-7xl">{title}</h1>
        </Reveal>
        {intro && (
          <Reveal delay={240}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/65">{intro}</p>
          </Reveal>
        )}
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline" | "pine";
  className?: string;
}) {
  const styles = {
    gold: "bg-white text-black shadow-lg shadow-black/20 hover:bg-gold",
    pine: "bg-pine text-white hover:bg-pine-dark hover:shadow-lg hover:shadow-black/20",
    outline: "border border-white/30 text-white hover:border-white hover:bg-white/5",
  }[variant];
  return (
    <Link
      href={href}
      className={`group/btn inline-flex max-w-full items-center justify-center gap-2.5 px-6 py-3.5 text-center text-[0.95rem] font-semibold tracking-wide transition duration-300 sm:px-8 ${styles} ${className}`}
    >
      {children}
      {variant !== "outline" && <Icon name="arrow" className="h-4 w-4 transition group-hover/btn:translate-x-1" />}
    </Link>
  );
}

/** "Get started" band shown at the bottom of each page. */
export function CtaBand({
  title = "Considering me for a board, advisory or expert role?",
  body = "Search firms, owners, investors and counsel are welcome. Tell me a little about the opportunity and I will reply directly.",
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-pine-deep text-white">
      <DarkBackdrop glow="left" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/40 to-transparent" />
      <Reveal className="relative mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:py-28">
        <div className="max-w-2xl">
          <Eyebrow light>Get started</Eyebrow>
          <h2 className="mt-5 text-4xl leading-[1.1] sm:text-5xl">{title}</h2>
          <p className="mt-5 text-lg text-white/65">{body}</p>
        </div>
        <ButtonLink href="/contact">Start a conversation</ButtonLink>
      </Reveal>
    </section>
  );
}
