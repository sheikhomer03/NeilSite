import type { Metadata } from "next";
import { Newsreader, Public_Sans } from "next/font/google";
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
    <html lang="en" className={`${newsreader.variable} ${publicSans.variable} antialiased`}>
      <body className="min-h-screen">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-pine focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
