import Image from "next/image";
import Link from "next/link";
import {
  advisory,
  board,
  credentials,
  experience,
  expert,
  expertSettings,
  facts,
  hero,
  images,
  insights,
  nav,
  whyMe,
} from "@/lib/content";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";
import { ButtonLink, DarkBackdrop, Eyebrow, SectionHeading, SmallHeading } from "./ui";

/* ================================================================== */
/* HOME                                                                */
/* ================================================================== */

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-pine-deep text-white">
      <DarkBackdrop />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 sm:pt-32 lg:grid-cols-[1fr_400px] lg:gap-14 lg:pb-28 lg:pt-44">
        <div>
          <Reveal>
            <Eyebrow light>{hero.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 text-[2.6rem] leading-[1.05] sm:text-6xl lg:text-[4.2rem]">{hero.title}</h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/75">{hero.lede}</p>
          </Reveal>
          <Reveal delay={300} className="mt-10 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap sm:gap-4">
            <ButtonLink href="/contact" className="w-full min-[420px]:w-auto">Start a conversation</ButtonLink>
            <ButtonLink href="/board-service" variant="outline" className="w-full min-[420px]:w-auto">
              Board experience
            </ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={150} from="scale" className="relative order-first mx-auto w-full max-w-[250px] sm:max-w-[320px] lg:order-last lg:max-w-none">
          <div className="absolute -bottom-3 -right-3 h-full w-full border border-gold/40 sm:-bottom-4 sm:-right-4" />
          <div className="relative aspect-[4/5] overflow-hidden bg-pine shadow-2xl shadow-black/60 ring-1 ring-white/10">
            <Image
              src="/neil-stern.jpg"
              alt="Portrait of Neil Stern"
              fill
              priority
              sizes="(min-width: 1024px) 400px, (min-width: 640px) 320px, 250px"
              className="object-cover object-top"
            />
          </div>
        </Reveal>
      </div>

      <div className="relative border-t border-white/10 bg-white/[0.02] backdrop-blur-sm">
        <ul className="mx-auto grid max-w-7xl grid-cols-1 overflow-hidden px-5 text-sm text-white/80 sm:grid-cols-2 sm:px-8 lg:grid-cols-4">
          {hero.badges.map((b, i) => (
            <Reveal
              key={b}
              as="li"
              delay={i * 80}
              from="fade"
              className="-mt-px flex items-center gap-3 border-t border-white/10 py-4 sm:even:border-l sm:even:pl-6 lg:justify-center lg:border-l lg:px-4 lg:first:justify-start lg:first:border-l-0 lg:first:pl-0 lg:last:justify-end lg:last:pr-0"
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-gold/30 bg-gold/10 text-gold">
                <Icon name="check" className="h-3 w-3" />
              </span>
              <span className="leading-snug">{b}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Facts() {
  return (
    <section aria-label="Key figures" className="bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-1 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.35fr_1.35fr_1fr_1fr]">
        {facts.map((f, i) => (
          <Reveal
            key={f.value}
            delay={i * 80}
            className="border-b border-line py-10 sm:px-6 lg:border-b-0 lg:border-r lg:last:border-r-0 lg:first:pl-0"
          >
            <p className="whitespace-nowrap font-display text-[clamp(1.75rem,3.2vw,2.25rem)] tabular-nums text-pine lg:text-[2rem]">
              {f.value}
            </p>
            <p className="mt-2 text-sm text-muted">{f.label}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/** Cards linking to each inner page. */
export function Overview() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="How I can help"
          title="Operator, director, adviser and expert"
          intro="Six years as a CEO and thirty-four as a retail strategist, now applied to boardrooms, advisory engagements and the courtroom."
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {nav.map((item, i) => (
            <Reveal key={item.href} delay={(i % 3) * 100} className="h-full">
              <Link
                href={item.href}
                className="group flex h-full flex-col overflow-hidden border border-line bg-surface transition hover:-translate-y-1 hover:shadow-xl hover:shadow-pine/10"
              >
                <div className="relative aspect-[16/10] overflow-hidden">
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-2xl">{item.label}</h3>
                  <p className="mt-3 flex-1 text-muted">{item.summary}</p>
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-pine">
                    Learn more
                    <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
          <Reveal delay={200} className="h-full">
            <div className="flex h-full flex-col justify-between bg-pine-deep p-6 text-white sm:p-8">
              <div>
                <Eyebrow light>Currently</Eyebrow>
                <p className="mt-5 font-display text-3xl leading-snug">
                  Taking on board and advisory roles.
                </p>
                <ul className="mt-6 space-y-2 text-sm text-white/70">
                  {board.current.map((b) => (
                    <li key={b.name}>{b.name}</li>
                  ))}
                </ul>
              </div>
              <div className="mt-8">
                <ButtonLink href="/contact">Get in touch</ButtonLink>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Strip of advisory client names. */
export function ClientStrip() {
  const names = advisory.clients.flatMap((c) => c.names.split(", "));
  return (
    <section className="relative overflow-hidden bg-pine-deep py-20 text-white lg:py-24">
      <DarkBackdrop glow="left" />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

      <Reveal className="relative mx-auto flex max-w-7xl items-center gap-6 px-5 sm:px-8">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/25" />
        <p className="max-w-md text-center text-[0.7rem] font-semibold uppercase leading-relaxed tracking-[0.28em] text-gold/80 sm:max-w-none">
          Strategy work with many of the best-known names in retail
        </p>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/25" />
      </Reveal>

      {/* Continuous marquee (paused on hover) */}
      <Reveal
        delay={150}
        from="fade"
        className="relative mt-12 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)] motion-reduce:hidden"
      >
        <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? true : undefined} className="flex shrink-0 items-center">
              {names.map((n) => (
                <li key={n} className="flex items-center gap-14 pr-14">
                  <span className="whitespace-nowrap font-display text-3xl text-white/55 transition duration-300 hover:text-white sm:text-4xl">
                    {n}
                  </span>
                  <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-gold/40" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </Reveal>

      {/* Static grid for visitors who prefer reduced motion */}
      <div className="relative mx-auto mt-12 hidden max-w-7xl px-5 motion-reduce:block sm:px-8">
      <ul className="grid grid-cols-2 gap-px border border-white/10 bg-white/10 sm:grid-cols-3 lg:grid-cols-4">
        {names.map((n) => (
          <li key={n} className="grid place-items-center bg-pine-deep px-3 py-5 text-center font-display text-lg leading-snug text-white/70 sm:text-xl">
            {n}
          </li>
        ))}
      </ul>
      </div>

      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
    </section>
  );
}

/* ================================================================== */
/* BOARD SERVICE                                                       */
/* ================================================================== */

function BoardList({ title, items }: { title: string; items: { name: string; note: string }[] }) {
  return (
    <div>
      <SmallHeading light>{title}</SmallHeading>
      <ul className="mt-4 divide-y divide-white/10">
        {items.map((b) => (
          <li key={b.name} className="py-3">
            <p className="font-display text-xl text-white">{b.name}</p>
            <p className="text-sm text-white/60">{b.note}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function BoardService() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading label="What I bring" title="Experience on both sides of the table" />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {board.strengths.map((s, i) => (
            <Reveal
              key={s.title}
              delay={(i % 2) * 100}
              className="group h-full border border-line bg-surface p-6 transition sm:p-8 hover:-translate-y-1 hover:border-pine/40 hover:shadow-xl hover:shadow-pine/5"
            >
              <span className="grid h-12 w-12 place-items-center bg-pine/8 text-pine transition group-hover:bg-pine group-hover:text-white">
                <Icon name={s.icon} />
              </span>
              <h3 className="mt-6 text-2xl">{s.title}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 bg-pine-dark">
          <div className="grid gap-10 p-8 sm:p-12 md:grid-cols-2 lg:grid-cols-3 lg:gap-14">
            <BoardList title="Current boards" items={board.current} />
            <BoardList title="Former boards" items={board.former} />
            <BoardList title="Industry leadership" items={board.leadership} />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/* EXPERIENCE                                                          */
/* ================================================================== */

export function Experience() {
  return (
    <section className="bg-surface py-24 lg:py-28">
      <div className="mx-auto max-w-5xl px-5 sm:px-8">
        <ol className="relative border-l border-line">
          {experience.roles.map((r) => (
            <li key={r.org} className="relative pb-14 pl-8 last:pb-0 sm:pl-12">
              <span className="absolute -left-[7px] top-2 h-3.5 w-3.5 rounded-full border-2 border-surface bg-brass ring-1 ring-brass" />
              <Reveal>
                <p className="text-sm font-semibold tabular-nums tracking-wide text-brass">{r.years}</p>
                <h2 className="mt-2 text-3xl">{r.title}</h2>
                <p className="mt-1 text-lg text-muted">{r.org}</p>
                <ul className="mt-5 space-y-3">
                  {r.points.map((p) => (
                    <li key={p} className="flex gap-3 text-ink/85">
                      <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-pine" />
                      <span>{p}</span>
                    </li>
                  ))}
                </ul>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ================================================================== */
/* ADVISORY                                                            */
/* ================================================================== */

export function Advisory() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          label="Areas of practice"
          title="Short, focused engagements"
          intro="I stay involved through the outcome, working with boards, owners and management teams on the decisions that change a company's direction."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {advisory.services.map((s, i) => (
            <Reveal key={s.title} delay={i * 100} className="h-full border-t-2 border-pine bg-surface p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between">
                <Icon name={s.icon} className="h-8 w-8 text-brass" />
                <span className="font-display text-4xl text-line">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-2xl">{s.title}</h3>
              <p className="mt-3 text-muted">{s.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-20">
          <SmallHeading>Selected advisory relationships</SmallHeading>
          <ul className="mt-6 grid border-t border-line md:grid-cols-2">
            {advisory.clients.map((c) => (
              <li key={c.names} className="border-b border-line py-6 md:odd:border-r md:odd:pr-8 md:even:pl-8">
                <p className="font-display text-2xl">{c.names}</p>
                <p className="mt-1 text-sm text-muted">{c.note}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/* EXPERT WITNESS                                                      */
/* ================================================================== */

export function ExpertWitness() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_420px]">
        <div>
          <SectionHeading label="Areas of testimony" title="Plain, well-supported opinions" />
          <div className="mt-10 space-y-4">
            {expert.areas.map((a, i) => (
              <Reveal key={a.title} delay={i * 100} className="flex flex-col gap-3 border border-line bg-surface p-6 sm:flex-row sm:gap-6 sm:p-7">
                <span className="font-display text-3xl leading-none text-brass sm:text-4xl">0{i + 1}</span>
                <div>
                  <h3 className="text-2xl">{a.title}</h3>
                  <p className="mt-1 text-muted">{a.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10 flex flex-col items-start gap-6 border-l-4 border-gold bg-pine-deep p-6 text-white sm:p-8 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-lg italic text-white/85">{expert.note}</p>
            <ButtonLink href="/contact">Request CV</ButtonLink>
          </Reveal>
        </div>

        <Reveal delay={150} className="relative hidden aspect-[3/4] overflow-hidden lg:block">
          <Image
            src={images.gavel}
            alt="A judge's gavel"
            fill
            sizes="420px"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/* INSIGHTS                                                            */
/* ================================================================== */

export function Insights() {
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal>
          <h2 className="flex items-center gap-3 text-4xl">
            <Icon name="book" className="h-8 w-8 text-brass" /> Books
          </h2>
          <div className="relative mt-6 aspect-[16/7] overflow-hidden">
            <Image src={images.books} alt="Shelves of books in a library" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <ul className="border-t border-line">
            {insights.books.map((b) => (
              <li key={b.title} className="grid grid-cols-[80px_1fr] gap-4 border-b border-line py-5">
                <span className="pt-1 text-sm tabular-nums text-muted">{b.year}</span>
                <div>
                  <p className="font-display text-xl leading-snug">{b.title}</p>
                  <p className="mt-1 text-sm text-muted">{b.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={100}>
          <h2 className="flex items-center gap-3 text-4xl">
            <Icon name="mic" className="h-8 w-8 text-brass" /> Keynotes
          </h2>
          <div className="relative mt-6 aspect-[16/7] overflow-hidden">
            <Image
              src={images.stage}
              alt="A speaker on stage giving a keynote to a large audience"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <ul className="border-t border-line">
            {insights.keynotes.map((k) => (
              <li key={k.audience} className="border-b border-line py-5">
                <p className="font-display text-xl leading-snug">{k.audience}</p>
                <p className="mt-1 text-sm text-muted">{k.topic}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ================================================================== */
/* ADDED SECTIONS                                                      */
/* ================================================================== */

/** Home: "why work with me" checklist beside the portrait. */
export function WhyMe() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal from="left" className="relative hidden aspect-[4/3] overflow-hidden shadow-2xl shadow-black/15 lg:block">
          <Image src={images.boardTable} alt="Executives taking notes around a meeting table" fill sizes="45vw" className="object-cover" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-pine-deep/90 to-transparent p-8">
            <p className="font-display text-2xl text-white">Operator. Director. Adviser.</p>
          </div>
        </Reveal>
        <div>
          <SectionHeading label={whyMe.label} title={whyMe.title} />
          <ul className="mt-8 grid gap-4">
            {whyMe.points.map((p, i) => (
              <Reveal key={p} as="li" delay={i * 70} from="right" className="flex gap-4 border-b border-line pb-4">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-pine text-white">
                  <Icon name="check" className="h-3.5 w-3.5" />
                </span>
                <span className="text-ink/85">{p}</span>
              </Reveal>
            ))}
          </ul>
          <Reveal delay={200} className="mt-8 border-l-2 border-brass pl-6">
            <p className="font-display text-2xl leading-snug text-ink">{whyMe.closing}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Home: expert-witness and credentials previews with links to full pages. */
export function HomePreviews() {
  return (
    <section className="py-24 lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 lg:grid-cols-2">
        <Reveal className="flex h-full flex-col bg-pine-deep p-6 text-white sm:p-12">
          <Eyebrow light>{expert.label}</Eyebrow>
          <h2 className="mt-4 text-4xl">{expert.title}</h2>
          <p className="mt-4 text-white/70">{expert.intro}</p>
          <ul className="mt-8 flex-1 space-y-4">
            {expert.areas.map((a, i) => (
              <li key={a.title} className="flex gap-4">
                <span className="font-display text-2xl text-gold">0{i + 1}</span>
                <div>
                  <p className="font-display text-xl">{a.title}</p>
                  <p className="text-sm text-white/60">{a.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <ButtonLink href="/expert-witness">Explore expert witness work</ButtonLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="flex h-full flex-col border border-line bg-surface p-6 sm:p-12">
          <Eyebrow>{credentials.label}</Eyebrow>
          <h2 className="mt-4 text-4xl">{credentials.title}</h2>
          <div className="mt-8 flex-1 space-y-7">
            <div>
              <SmallHeading>Education</SmallHeading>
              <ul className="mt-3 space-y-1.5">
                {credentials.academic.map((e) => (
                  <li key={e} className="text-ink/85">{e}</li>
                ))}
              </ul>
            </div>
            <div>
              <SmallHeading>Books and writing</SmallHeading>
              <ul className="mt-3 space-y-1.5">
                {credentials.publications.map((e) => (
                  <li key={e} className="text-ink/85">{e}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <ButtonLink href="/experience" variant="pine">View full experience</ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/** Experience page: academic training, publications, leadership. */
export function Credentials() {
  const cols = [
    { title: "Academic training", icon: "book", items: credentials.academic },
    { title: "Selected publications", icon: "compass", items: credentials.publications },
    { title: "Industry leadership", icon: "users", items: credentials.leadership },
  ];
  return (
    <section className="py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading label={credentials.label} title={credentials.title} />
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cols.map((c, i) => (
            <Reveal key={c.title} delay={i * 100} className="h-full border border-line bg-surface p-6 sm:p-8">
              <Icon name={c.icon} className="h-8 w-8 text-brass" />
              <h3 className="mt-5 text-2xl">{c.title}</h3>
              <ul className="mt-4 space-y-3">
                {c.items.map((it) => (
                  <li key={it} className="border-t border-line pt-3 text-muted">{it}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
        <Reveal className="mt-8 flex flex-col items-start justify-between gap-4 bg-pine px-6 py-6 sm:px-8 text-white sm:flex-row sm:items-center">
          <p className="font-display text-xl">Now taking on board and advisory roles.</p>
          <Link href="/insights" className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-white">
            Writing and speaking <Icon name="arrow" className="h-4 w-4" />
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

/** Expert witness page: litigation / arbitration settings. */
export function ExpertSettings() {
  return (
    <section className="bg-pine-deep py-24 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading label={expertSettings.label} title={expertSettings.title} light />
        <div className="mt-12 grid gap-px bg-white/10 md:grid-cols-3">
          {expertSettings.items.map((it, i) => (
            <Reveal key={it.title} delay={i * 100} className="h-full bg-pine-deep p-8">
              <Icon name="scale" className="h-8 w-8 text-gold" />
              <h3 className="mt-5 text-2xl">{it.title}</h3>
              <p className="mt-3 text-white/70">{it.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
