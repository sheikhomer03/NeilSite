import { ClientStrip, Facts, Hero, HomePreviews, Overview, WhyMe } from "@/components/sections";
import { CtaBand } from "@/components/ui";

export default function Home() {
  return (
    <>
      <Hero />
      <Facts />
      <WhyMe />
      <ClientStrip />
      <Overview />
      <HomePreviews />
      <CtaBand />
    </>
  );
}
