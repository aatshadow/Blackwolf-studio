import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import WebsGrid from "@/components/sections/WebsGrid";
import Testimonials from "@/components/sections/Testimonials";
import Process from "@/components/sections/Process";
import Booking from "@/components/sections/Booking";
import Footer from "@/components/sections/Footer";

export const metadata: Metadata = {
  title: "Webs de lujo & landings que convierten — Black Wolf Studio",
  description:
    "Webs de lujo, hospitality, corporativas y funnels de alta conversión. Diseño cinemático e ingeniería real. Mira el trabajo y reserva una llamada.",
};

export default function WebsPage() {
  return (
    <main className="relative z-10">
      <PageHeader
        accent="#E0C181"
        eyebrow={{ es: "Webs & landings", en: "Websites & landings" }}
        title={{ es: "Webs que venden", en: "Websites that sell" }}
        highlight={{ es: "antes de hablar.", en: "before you speak." }}
        sub={{
          es: "Webs de lujo, hospitality, corporativas y funnels que convierten. Diseño cinemático, ingeniería real, conversión medible.",
          en: "Luxury, hospitality, corporate sites and high-converting funnels. Cinematic design, real engineering, measurable conversion.",
        }}
        secondaryHref="#contenido"
        secondaryLabel={{ es: "Ver webs", en: "See webs" }}
      />
      <WebsGrid />
      <Testimonials kind="web" index="02" />
      <Process />
      <Booking />
      <Footer />
    </main>
  );
}
