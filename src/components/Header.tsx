"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/content";
import { Icon } from "./Icon";
import { DarkBackdrop } from "./ui";

const mobileLinks = [{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }];

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the mobile menu is open: lock page scroll, close on Escape or when the screen widens to desktop.
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    root.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1280 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      root.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);
  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          open
            ? "border-b border-white/10 bg-pine-deep"
            : scrolled
              ? "border-b border-white/10 bg-pine-deep/90 shadow-lg shadow-black/20 backdrop-blur-md"
              : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <Link href="/" onClick={close} className="flex flex-col leading-tight text-white">
            <span className="font-display text-xl font-semibold min-[380px]:text-2xl">{site.name}</span>
            <span className="whitespace-nowrap text-[0.56rem] uppercase tracking-[0.12em] text-gold min-[380px]:text-[0.62rem] min-[380px]:tracking-[0.16em] sm:text-[0.66rem] sm:tracking-[0.2em]">
              {site.tagline}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-7 xl:flex">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`relative py-1 text-sm transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:bg-gold after:transition-transform ${
                  isActive(item.href)
                    ? "text-white after:scale-x-100"
                    : "text-white/75 after:scale-x-0 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              aria-current={isActive("/contact") ? "page" : undefined}
              className="bg-white px-5 py-2.5 text-sm font-semibold tracking-wide text-black transition duration-300 hover:bg-gold"
            >
              Start a conversation
            </Link>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className={`-mr-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border text-white transition duration-300 xl:hidden ${
              open ? "border-white/25 bg-white/10" : "border-white/15 hover:border-white/30"
            }`}
          >
            <Icon name={open ? "close" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Mobile and tablet menu: full-screen panel */}
      <div
        id="mobile-nav"
        inert={!open}
        className={`fixed inset-0 z-40 flex flex-col bg-pine-deep pt-18 text-white transition-[opacity,visibility] duration-300 xl:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        <DarkBackdrop />

        <nav aria-label="Mobile" className="relative flex-1 overflow-y-auto px-5 pt-6 sm:px-8 sm:pt-10">
          <ul className="mx-auto max-w-3xl">
            {mobileLinks.map((item, i) => {
              const active = isActive(item.href);
              return (
                <li
                  key={item.href}
                  style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}
                  className={`border-b border-white/10 transition-[opacity,translate] duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:translate-none ${
                    open ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
                  }`}
                >
                  <Link
                    href={item.href}
                    onClick={close}
                    aria-current={active ? "page" : undefined}
                    className="group flex items-center gap-5 py-4 sm:py-5"
                  >
                    <span className={`w-6 text-xs tabular-nums tracking-wider ${active ? "text-gold" : "text-white/35"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`flex-1 font-display text-[1.55rem] leading-tight transition-colors sm:text-3xl ${
                        active ? "text-white" : "text-white/70 group-hover:text-white"
                      }`}
                    >
                      {item.label}
                    </span>
                    {active ? (
                      <span aria-hidden="true" className="h-px w-6 bg-gold" />
                    ) : (
                      <Icon
                        name="arrow"
                        className="h-4 w-4 text-white/30 transition group-hover:translate-x-1 group-hover:text-white"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div
          style={{ transitionDelay: open ? "380ms" : "0ms" }}
          className={`relative border-t border-white/10 px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-6 transition-opacity duration-500 sm:px-8 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="mx-auto max-w-3xl">
            <Link
              href="/contact"
              onClick={close}
              className="group flex w-full items-center justify-center gap-2.5 bg-white px-6 py-4 font-semibold tracking-wide text-black transition duration-300 hover:bg-gold"
            >
              Start a conversation
              <Icon name="arrow" className="h-4 w-4 transition group-hover:translate-x-1" />
            </Link>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-sm text-white/55">
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 transition hover:text-white">
                <Icon name="mail" className="h-4 w-4 text-gold" />
                {site.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <Icon name="pin" className="h-4 w-4 text-gold" />
                {site.location}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
