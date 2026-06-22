import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Cursor from "@/components/ui/Cursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Grain from "@/components/ui/Grain";
import Ambient from "@/components/ui/Ambient";
import StickyCTA from "@/components/ui/StickyCTA";

import Hero from "@/components/sections/Hero";
import ProofBand from "@/components/sections/ProofBand";
import Showcase from "@/components/sections/Showcase";
import Capabilities from "@/components/sections/Capabilities";
import Manifesto from "@/components/sections/Manifesto";
import Process from "@/components/sections/Process";
import FAQ from "@/components/sections/FAQ";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Cursor />
      <Grain />
      <Ambient />
      <Preloader />
      <Nav />
      <StickyCTA />

      <main className="relative z-10">
        <Hero />
        <ProofBand />
        <Showcase />
        <Capabilities />
        <Manifesto />
        <Process />
        <FAQ />
        <Booking />
        <Footer />
      </main>
    </>
  );
}
