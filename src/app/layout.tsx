import type { Metadata } from "next";
import { Manrope, Newsreader, Public_Sans } from "next/font/google";
import { Footer } from "@/components/Contact";
import { Header } from "@/components/Header";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const publicSans = Public_Sans({
  variable: "--font-public-sans",
  subsets: ["latin"],
});

// Used only on the contact page, so it is not preloaded everywhere.
const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Neil Stern | Board Director & Retail Executive",
    template: "%s | Neil Stern",
  },
  description:
    "Former CEO of Good Food Holdings and Shafer Vineyards. Board director, strategic adviser and expert witness for the retail and food industry.",
  openGraph: {
    title: "Neil Stern | Board Director & Retail Executive",
    description:
      "Board service, advisory and expert witness work for retail and food companies.",
    images: ["/neil-stern.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${publicSans.variable} ${manrope.variable} scroll-smooth scroll-pt-20 antialiased motion-reduce:scroll-auto min-[1800px]:text-[17px] min-[2300px]:text-[18px]`}
    >
      <body
        className={[
          "min-h-screen bg-paper font-sans leading-[1.65] text-ink selection:bg-ink selection:text-white",
          // Default heading style (zero specificity, so any class on a heading overrides it)
          "[:where(&)_:where(h1,h2,h3)]:font-display [:where(&)_:where(h1,h2,h3)]:font-medium",
          "[:where(&)_:where(h1,h2,h3)]:tracking-[-0.01em] [:where(&)_:where(h1,h2,h3)]:text-balance",
          // Keyboard focus ring
          "[:where(&)_:where(:focus-visible)]:outline-2 [:where(&)_:where(:focus-visible)]:outline-offset-3 [:where(&)_:where(:focus-visible)]:outline-brass",
        ].join(" ")}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-pine focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main" className="overflow-x-clip">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
