import Preloader from "@/components/Preloader";
import Hero from "@/components/sections/Hero";
import ProofBand from "@/components/sections/ProofBand";
import Paths from "@/components/sections/Paths";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <>
      <Preloader />
      <main className="relative z-10">
        <Hero />
        <ProofBand />
        <Paths />
        <Booking />
        <Footer />
      </main>
    </>
  );
}
