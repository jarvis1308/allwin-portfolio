import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { ForumsMarquee } from "@/components/forums-marquee";
import { About } from "@/components/about";
import { PracticeAreas } from "@/components/practice-areas";
import { Approach } from "@/components/approach";
import { Faq } from "@/components/faq";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { DisclaimerGate } from "@/components/disclaimer-gate";

export default function Home() {
  return (
    <>
      <DisclaimerGate />
      <Navbar />
      <main id="main">
        <Hero />
        <ForumsMarquee />
        <About />
        <PracticeAreas />
        <Approach />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
