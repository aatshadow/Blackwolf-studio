import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import Apps from "@/components/sections/Apps";
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Apps & plataformas a medida — Black Wolf Studio",
  description:
    "Diseñamos y construimos SaaS, CRMs, herramientas con IA, dashboards y apps a medida. Mira ejemplos reales en producción y reserva una llamada.",
};

export default function AppsPage() {
  return (
    <main className="relative z-10">
      <PageHeader
        accent="#37C8E0"
        eyebrow={{ es: "Apps & plataformas", en: "Apps & platforms" }}
        title={{ es: "Apps que tu negocio", en: "Apps your business" }}
        highlight={{ es: "usa todos los días.", en: "uses every day." }}
        sub={{
          es: "SaaS, CRMs, herramientas con IA, dashboards y apps a medida — diseñadas y construidas de cero, en producción.",
          en: "SaaS, CRMs, AI tools, dashboards and custom apps — designed and built from scratch, in production.",
        }}
        secondaryHref="#trabajo"
        secondaryLabel={{ es: "Ver apps", en: "See apps" }}
      />
      <Apps />
      <Testimonials kind="app" index="03" />
      <Process />
      <Booking />
      <Footer />
    </main>
  );
}
