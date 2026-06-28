import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Manifesto from "@/components/sections/Manifesto";
import Capabilities from "@/components/sections/Capabilities";
import FAQ from "@/components/sections/FAQ";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "El estudio — Black Wolf Studio",
  description:
    "Consultoría tecnológica boutique: diseño e ingeniería in-house, pocos clientes y obsesión por el detalle. Conoce cómo trabajamos y reserva una llamada.",
};

export default function AboutPage() {
  return (
    <main className="relative z-10">
      <PageHeader
        eyebrow={{ es: "El estudio", en: "The studio" }}
        title={{ es: "No hacemos páginas.", en: "We don't make pages." }}
        highlight={{ es: "Construimos productos.", en: "We build products." }}
        sub={{
          es: "Consultoría tecnológica boutique: diseño e ingeniería in-house, pocos clientes y una obsesión por que cada producto se sienta inevitable.",
          en: "A boutique technology consultancy: in-house design and engineering, few clients and an obsession with making every product feel inevitable.",
        }}
        secondaryHref="#estudio"
        secondaryLabel={{ es: "Conócenos", en: "Learn more" }}
      />
      <Manifesto />
      <Capabilities />
      <FAQ />
      <Booking />
      <Footer />
    </main>
  );
}
