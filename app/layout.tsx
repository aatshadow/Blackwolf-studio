import type { Metadata, Viewport } from "next";
import { Fraunces, Inter_Tight, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { LangProvider } from "@/lib/lang";
import Nav from "@/components/Nav";
import Cursor from "@/components/ui/Cursor";
import SmoothScroll from "@/components/ui/SmoothScroll";
import Grain from "@/components/ui/Grain";
import Ambient from "@/components/ui/Ambient";
import StickyCTA from "@/components/ui/StickyCTA";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz", "SOFT", "WONK"],
});

const interTight = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-inter-tight",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://studio.blackwolfsec.io"),
  title: "Black Wolf Studio — Diseñamos y construimos webs y apps de otro nivel",
  description:
    "Estudio de diseño y desarrollo de Black Wolf. Webs de lujo, plataformas SaaS, apps con IA y funnels que convierten. Reserva una llamada y construimos tu producto digital.",
  keywords: [
    "diseño web premium",
    "desarrollo de apps",
    "agencia software",
    "SaaS",
    "landing page",
    "Black Wolf Studio",
  ],
  openGraph: {
    title: "Black Wolf Studio — Productos digitales de 2 millones",
    description:
      "Webs de lujo, plataformas SaaS y apps con IA. Mira lo que construimos y reserva tu llamada.",
    type: "website",
    locale: "es_ES",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="es"
      className={`${fraunces.variable} ${interTight.variable} ${jetbrains.variable}`}
    >
      <body>
        <LangProvider>
          <SmoothScroll />
          <Cursor />
          <Grain />
          <Ambient />
          <Nav />
          <StickyCTA />
          {children}
        </LangProvider>
      </body>
    </html>
  );
}
