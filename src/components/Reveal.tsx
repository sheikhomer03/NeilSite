"use client";

import { useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";

// Starting (hidden) state for each entrance direction.
const hiddenState = {
  up: "translate-y-7 opacity-0",
  left: "-translate-x-10 opacity-0",
  right: "translate-x-10 opacity-0",
  scale: "scale-95 opacity-0",
  fade: "opacity-0",
} as const;

/**
 * Animates its children in (once) when they scroll into view.
 * Motion's useInView detects visibility; the animation itself is a Tailwind
 * CSS transition, so it always completes even if JavaScript is busy.
 */
export function Reveal({
  children,
  className = "",
  delay = 0,
  from = "up",
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  /** Delay in milliseconds. */
  delay?: number;
  from?: keyof typeof hiddenState;
  as?: "div" | "li";
}) {
  const ref = useRef<HTMLDivElement & HTMLLIElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -60px 0px" });
  // Drop the entrance delay once the entrance is done, so hover effects stay snappy.
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!inView) return;
    const t = setTimeout(() => setSettled(true), delay + 900);
    return () => clearTimeout(t);
  }, [inView, delay]);

  const Tag = as;
  return (
    <Tag
      ref={ref}
      style={settled ? undefined : { transitionDelay: `${delay}ms` }}
      className={`transition-[opacity,translate,scale] duration-[800ms] ease-[cubic-bezier(0.2,0.7,0.2,1)] motion-reduce:translate-none motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none ${
        inView ? "translate-none scale-100 opacity-100" : hiddenState[from]
      } ${className}`}
    >
      {children}
    </Tag>
  );
}
