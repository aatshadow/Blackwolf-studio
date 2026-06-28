"use client";

import { useLang } from "@/lib/lang";

/** Embeds a Calendly or Cal.com scheduling page as a themed iframe so
 *  visitors book a slot instantly. Provider is detected from the URL. */
export default function BookingCalendar({ url }: { url: string }) {
  const { lang } = useLang();

  const src = buildSrc(url);

  return (
    <div
      className="relative overflow-hidden rounded-3xl border border-line bg-ink/60 backdrop-blur-xl"
      style={{ boxShadow: "0 40px 120px -40px rgba(0,0,0,0.7)" }}
    >
      <iframe
        src={src}
        title={lang === "es" ? "Reserva tu llamada" : "Book your call"}
        className="h-[640px] w-full md:h-[700px]"
        style={{ border: "0", colorScheme: "dark" }}
        loading="lazy"
      />
      <noscript>
        <a href={url} target="_blank" rel="noopener noreferrer">
          {lang === "es" ? "Abrir calendario" : "Open calendar"}
        </a>
      </noscript>
    </div>
  );
}

function buildSrc(url: string) {
  try {
    const u = new URL(url);
    if (u.hostname.includes("calendly.com")) {
      u.searchParams.set("hide_gdpr_banner", "1");
      u.searchParams.set("background_color", "06070a");
      u.searchParams.set("text_color", "eef1f6");
      u.searchParams.set("primary_color", "c9a96a");
      return u.toString();
    }
    if (u.hostname.includes("cal.com")) {
      if (!u.searchParams.has("theme")) u.searchParams.set("theme", "dark");
      return u.toString();
    }
    return url;
  } catch {
    return url;
  }
}
