import { About } from "@/components/About";
import { Certificate } from "@/components/Certificate";
import { Cursor } from "@/components/Cursor";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Marquee } from "@/components/Marquee";
import { Project } from "@/components/Project";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { Skills } from "@/components/Skills";
import { marquee } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Marquee items={marquee} />
        <About />
        <Skills />
        <Journey />
        <Project />
        <Certificate />
      </main>
      <SiteFooter />
      <Cursor />
    </>
  );
}
