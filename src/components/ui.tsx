import Image from "next/image";
import Link from "next/link";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] ${
        light ? "text-gold" : "text-brass"
      }`}
    >
      <span className={`h-px w-8 ${light ? "bg-gold" : "bg-brass"}`} />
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

/** Dark banner at the top of every inner page. */
export function PageHero({
  label,
  title,
  intro,
  image,
}: {
  label: string;
  title: string;
  intro?: string;
  image: string;
}) {
  return (
    <section className="relative overflow-hidden bg-pine-deep text-white">
      <Image src={image} alt="" fill priority sizes="100vw" className="object-cover opacity-25" />
      <div className="absolute inset-0 bg-gradient-to-r from-pine-deep via-pine-deep/90 to-pine-deep/50" />
      <div className="relative mx-auto max-w-7xl px-5 pb-20 pt-36 sm:px-8 lg:pb-24 lg:pt-44">
        <Reveal>
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/60">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span className="mx-2">/</span>
            <span className="text-white/90">{label}</span>
          </nav>
          <Eyebrow light>{label}</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-5xl leading-[1.05] sm:text-6xl">{title}</h1>
          {intro && <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/75">{intro}</p>}
        </Reveal>
      </div>
    </section>
  );
}

export function ButtonLink({
  href,
  children,
  variant = "gold",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "gold" | "outline" | "pine";
}) {
  const styles = {
    gold: "bg-gold text-pine-deep hover:bg-white",
    pine: "bg-pine text-white hover:bg-pine-dark",
    outline: "border border-white/40 text-white hover:border-white hover:bg-white/10",
  }[variant];
  return (
    <Link
      href={href}
      className={`inline-flex max-w-full items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-center font-semibold transition sm:px-7 ${styles}`}
    >
      {children}
      {variant !== "outline" && <Icon name="arrow" className="h-4 w-4" />}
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
    <section className="bg-pine text-white">
      <Reveal className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-16 sm:px-8 lg:flex-row lg:items-center lg:py-20">
        <div className="max-w-2xl">
          <Eyebrow light>Get started</Eyebrow>
          <h2 className="mt-4 text-4xl leading-tight sm:text-5xl">{title}</h2>
          <p className="mt-4 text-lg text-white/75">{body}</p>
        </div>
        <ButtonLink href="/contact">Start a conversation</ButtonLink>
      </Reveal>
    </section>
  );
}
