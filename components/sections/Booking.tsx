"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, Loader2, Sparkles } from "lucide-react";
import BookingCalendar from "@/components/ui/BookingCalendar";
import { BOOKING_URL } from "@/lib/config";
import { useLang } from "@/lib/lang";

const C = {
  es: {
    eyebrow: "Reserva Ahora",
    title: "Hablemos de tu",
    titleAccent: "próximo producto.",
    sub: "Cuéntanos qué quieres construir. Si encaja, agendamos una llamada de estrategia de 30 minutos —sin compromiso— y te enseñamos exactamente cómo lo haríamos.",
    bullets: [
      "Diagnóstico de tu proyecto y oportunidades",
      "Propuesta de enfoque, stack y alcance",
      "Estimación honesta de inversión y plazos",
    ],
    note: "Respondemos en menos de 24 h. Plazas limitadas cada mes.",
    steps: ["Proyecto", "Alcance", "Contacto"],
    q1: "¿Qué quieres construir?",
    q2: "Presupuesto y plazo",
    q3: "¿Dónde te contactamos?",
    budgetLabel: "Inversión estimada",
    timelineLabel: "¿Para cuándo?",
    name: "Nombre",
    email: "Email",
    company: "Empresa",
    phone: "Teléfono (opcional)",
    message: "Cuéntanos más (opcional)",
    next: "Siguiente",
    back: "Atrás",
    submit: "Reservar mi llamada",
    sending: "Enviando…",
    successTitle: "¡Recibido!",
    successSub: "Hemos recibido tu solicitud. Te escribimos en menos de 24 h para agendar la llamada.",
    errType: "Elige una opción para continuar",
    errContact: "Necesitamos tu nombre y un email válido.",
    types: ["Web de lujo", "Plataforma / SaaS", "App con IA", "Funnel / Landing", "E-commerce", "Otro"],
    budgets: ["< 5k €", "5k – 15k €", "15k – 40k €", "40k+ €", "Aún no lo sé"],
    timelines: ["Lo antes posible", "1–3 meses", "3–6 meses", "Explorando"],
  },
  en: {
    eyebrow: "Book a Call",
    title: "Let's talk about your",
    titleAccent: "next product.",
    sub: "Tell us what you want to build. If it's a fit, we book a free 30-minute strategy call and show you exactly how we'd approach it.",
    bullets: [
      "A diagnosis of your project and opportunities",
      "A proposed approach, stack and scope",
      "An honest estimate of investment and timeline",
    ],
    note: "We reply within 24h. Limited slots each month.",
    steps: ["Project", "Scope", "Contact"],
    q1: "What do you want to build?",
    q2: "Budget and timeline",
    q3: "Where do we reach you?",
    budgetLabel: "Estimated investment",
    timelineLabel: "Timeline",
    name: "Name",
    email: "Email",
    company: "Company",
    phone: "Phone (optional)",
    message: "Tell us more (optional)",
    next: "Next",
    back: "Back",
    submit: "Book my call",
    sending: "Sending…",
    successTitle: "Received!",
    successSub: "We got your request. We'll email you within 24h to schedule the call.",
    errType: "Pick an option to continue",
    errContact: "We need your name and a valid email.",
    types: ["Luxury website", "Platform / SaaS", "AI app", "Funnel / Landing", "E-commerce", "Other"],
    budgets: ["< €5k", "€5k – 15k", "€15k – 40k", "€40k+", "Not sure yet"],
    timelines: ["ASAP", "1–3 months", "3–6 months", "Exploring"],
  },
};

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-xl border px-4 py-3 text-left text-sm transition-all ${
        active
          ? "border-gold/70 bg-gold/10 text-pearl"
          : "border-line text-mist hover:border-gold/40 hover:text-pearl"
      }`}
    >
      {children}
    </button>
  );
}

export default function Booking() {
  const { lang } = useLang();
  const t = C[lang];

  const [step, setStep] = useState(0);
  const [err, setErr] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [form, setForm] = useState({
    projectType: "",
    budget: "",
    timeline: "",
    name: "",
    email: "",
    company: "",
    phone: "",
    message: "",
  });

  const set = (k: keyof typeof form, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const next = () => {
    setErr("");
    if (step === 0 && !form.projectType) return setErr(t.errType);
    setStep((s) => Math.min(2, s + 1));
  };
  const back = () => {
    setErr("");
    setStep((s) => Math.max(0, s - 1));
  };

  const submit = async () => {
    setErr("");
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email);
    if (!form.name.trim() || !emailOk) return setErr(t.errContact);
    setStatus("sending");
    try {
      const res = await fetch("/api/reserva", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, lang }),
      });
      const json = await res.json();
      if (json.ok) setStatus("done");
      else setStatus("error");
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="reserva" className="relative overflow-hidden py-28 md:py-40">
      <div className="halo" style={{ top: "10%", left: "50%", width: 700, height: 700, background: "var(--color-gold-deep)", opacity: 0.16, transform: "translateX(-50%)" }} />
      <div className="mx-auto grid max-w-7xl items-start gap-14 px-6 md:grid-cols-2 md:px-10">
        {/* left — persuasion */}
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-gold/60" />
            <span className="eyebrow">{t.eyebrow}</span>
          </div>
          <h2 className="display text-[clamp(2.2rem,5.5vw,4rem)] text-pearl">
            {t.title} <span className="italic gold-foil">{t.titleAccent}</span>
          </h2>
          <p className="mt-6 max-w-md text-base text-mist md:text-lg">{t.sub}</p>

          <ul className="mt-9 space-y-4">
            {t.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/40 text-gold">
                  <Check size={13} strokeWidth={3} />
                </span>
                <span className="text-sm text-pearl/90">{b}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex items-center gap-2 text-sm text-faint">
            <Sparkles size={15} className="text-gold" />
            {t.note}
          </div>
        </div>

        {/* right — live calendar (if configured) or qualifying form */}
        {BOOKING_URL ? (
          <BookingCalendar url={BOOKING_URL} />
        ) : (
        <div
          className="relative rounded-3xl border border-line bg-ink/60 p-6 backdrop-blur-xl md:p-9"
          style={{ boxShadow: "0 40px 120px -40px rgba(0,0,0,0.7)" }}
        >
          <AnimatePresence mode="wait">
            {status === "done" ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex min-h-[420px] flex-col items-center justify-center text-center"
              >
                <motion.div
                  initial={{ scale: 0, rotate: -30 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 220, damping: 14 }}
                  className="flex h-16 w-16 items-center justify-center rounded-full bg-gold text-obsidian"
                >
                  <Check size={30} strokeWidth={3} />
                </motion.div>
                <h3 className="mt-6 font-serif text-3xl text-pearl">{t.successTitle}</h3>
                <p className="mt-3 max-w-xs text-sm text-mist">{t.successSub}</p>
              </motion.div>
            ) : (
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                {/* step indicator */}
                <div className="mb-7 flex items-center gap-2">
                  {t.steps.map((s, i) => (
                    <div key={s} className="flex flex-1 items-center gap-2">
                      <span
                        className={`font-mono text-[0.65rem] ${i <= step ? "text-gold" : "text-faint"}`}
                      >
                        0{i + 1}
                      </span>
                      <span className={`hidden text-xs sm:block ${i === step ? "text-pearl" : "text-faint"}`}>
                        {s}
                      </span>
                      <span className="h-px flex-1 bg-line">
                        <motion.span
                          className="block h-full bg-gold"
                          initial={false}
                          animate={{ width: i < step ? "100%" : i === step ? "50%" : "0%" }}
                        />
                      </span>
                    </div>
                  ))}
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    initial={{ opacity: 0, x: 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -24 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {step === 0 && (
                      <div>
                        <p className="mb-4 font-serif text-xl text-pearl">{t.q1}</p>
                        <div className="grid grid-cols-2 gap-2.5">
                          {t.types.map((ty) => (
                            <Chip key={ty} active={form.projectType === ty} onClick={() => set("projectType", ty)}>
                              {ty}
                            </Chip>
                          ))}
                        </div>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-6">
                        <div>
                          <p className="mb-3 text-sm text-mist">{t.budgetLabel}</p>
                          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                            {t.budgets.map((b) => (
                              <Chip key={b} active={form.budget === b} onClick={() => set("budget", b)}>
                                {b}
                              </Chip>
                            ))}
                          </div>
                        </div>
                        <div>
                          <p className="mb-3 text-sm text-mist">{t.timelineLabel}</p>
                          <div className="grid grid-cols-2 gap-2.5">
                            {t.timelines.map((tl) => (
                              <Chip key={tl} active={form.timeline === tl} onClick={() => set("timeline", tl)}>
                                {tl}
                              </Chip>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {step === 2 && (
                      <div>
                        <p className="mb-4 font-serif text-xl text-pearl">{t.q3}</p>
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <Field label={t.name} value={form.name} onChange={(v) => set("name", v)} />
                          <Field label={t.email} value={form.email} onChange={(v) => set("email", v)} type="email" />
                          <Field label={t.company} value={form.company} onChange={(v) => set("company", v)} />
                          <Field label={t.phone} value={form.phone} onChange={(v) => set("phone", v)} />
                        </div>
                        <div className="mt-3">
                          <Field label={t.message} value={form.message} onChange={(v) => set("message", v)} textarea />
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {(err || status === "error") && (
                  <p className="mt-4 text-sm text-down">
                    {err || (lang === "es" ? "Algo falló. Inténtalo de nuevo." : "Something went wrong. Try again.")}
                  </p>
                )}

                {/* controls */}
                <div className="mt-7 flex items-center justify-between gap-3">
                  {step > 0 ? (
                    <button
                      onClick={back}
                      className="flex items-center gap-1.5 rounded-full border border-line px-5 py-3 text-sm text-mist transition-colors hover:text-pearl"
                    >
                      <ArrowLeft size={15} /> {t.back}
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 2 ? (
                    <button
                      onClick={next}
                      className="flex items-center gap-1.5 rounded-full bg-pearl px-6 py-3 text-sm font-medium text-obsidian transition-transform hover:scale-[1.02]"
                    >
                      {t.next} <ArrowRight size={15} />
                    </button>
                  ) : (
                    <button
                      onClick={submit}
                      disabled={status === "sending"}
                      className="flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-obsidian transition-transform hover:scale-[1.02] disabled:opacity-70"
                      style={{ background: "linear-gradient(100deg,#8b7340,#e0c181,#fff6df,#e0c181,#8b7340)", backgroundSize: "200% auto" }}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 size={15} className="animate-spin" /> {t.sending}
                        </>
                      ) : (
                        <>
                          {t.submit} <ArrowRight size={15} />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        )}
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  type = "text",
  textarea = false,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[0.62rem] uppercase tracking-[0.2em] text-faint">
        {label}
      </span>
      {textarea ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          rows={3}
          className="w-full resize-none rounded-xl border border-line bg-obsidian/60 px-4 py-3 text-sm text-pearl outline-none transition-colors placeholder:text-faint focus:border-gold/60"
        />
      ) : (
        <input
          type={type}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full rounded-xl border border-line bg-obsidian/60 px-4 py-3 text-sm text-pearl outline-none transition-colors placeholder:text-faint focus:border-gold/60"
        />
      )}
    </label>
  );
}
