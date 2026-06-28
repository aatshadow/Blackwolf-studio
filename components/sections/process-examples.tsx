"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import {
  Check, Sparkles, Palette, Type, Workflow, Users, Target,
  Code2, Database, Cpu, GitCommit, Rocket, TrendingUp, MousePointer,
  Layers, Zap, Megaphone, Search, ArrowRight, Server, Globe,
} from "lucide-react";
import Counter from "@/components/ui/Counter";
import type { Lang } from "@/lib/lang";

export type StepExample = {
  accent: string;
  deliverable: { es: string; en: string };
  Body: (props: { lang: Lang }) => ReactNode;
};

/* ---------- shared bits ---------- */

function Anim({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

function Block({ title, icon: Icon, accent, children, className = "" }: { title: string; icon?: typeof Check; accent: string; children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-line bg-obsidian/50 p-4 ${className}`}>
      <p className="mb-3 flex items-center gap-2 font-mono text-[0.58rem] uppercase tracking-[0.22em] text-faint">
        {Icon && <Icon size={12} style={{ color: accent }} />}
        {title}
      </p>
      {children}
    </div>
  );
}

function Chip({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <span className="rounded-full border px-3 py-1 font-mono text-[0.62rem] text-mist" style={{ borderColor: `${accent}40` }}>
      {children}
    </span>
  );
}

function Node({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <span className="rounded-md border bg-graphite px-3 py-1.5 text-center text-[0.7rem] text-pearl" style={{ borderColor: `${accent}40` }}>
      {children}
    </span>
  );
}

/* ============================================================
   01 — ESTRATEGIA & DISEÑO
   ============================================================ */
const SWATCHES = [
  { c: "#0a0705", n: "Obsidian" },
  { c: "#1c1610", n: "Graphite" },
  { c: "#8b7340", n: "Gold deep" },
  { c: "#c9a96a", n: "Gold" },
  { c: "#e0c181", n: "Gold br." },
  { c: "#f3ece0", n: "Pearl" },
];
const TYPE_SCALE = [
  { label: "Display", px: "64", cls: "font-serif text-4xl font-light", sample: "Aa" },
  { label: "Título", px: "32", cls: "font-serif text-2xl font-light", sample: "Titular" },
  { label: "Cuerpo", px: "16", cls: "text-sm", sample: "Texto de párrafo legible" },
  { label: "Mono", px: "12", cls: "font-mono text-xs text-gold", sample: "ETIQUETA · 01" },
];

function StrategyBody({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const accent = "#E0C181";
  const flow = es
    ? ["Anuncio", "Landing", "VSL", "Agenda", "Gracias"]
    : ["Ad", "Landing", "VSL", "Booking", "Thanks"];
  const personas = es
    ? [{ t: "Fundador 30-45", d: "Quiere escalar sin perder calidad." }, { t: "Director de marketing", d: "Necesita conversión medible, ya." }]
    : [{ t: "Founder 30-45", d: "Wants to scale without losing quality." }, { t: "Marketing lead", d: "Needs measurable conversion, now." }];
  const deliverables = es
    ? ["Brandbook (PDF)", "Diseño en Figma", "Sitemap & flujos", "Guía de copy", "Sistema de UI"]
    : ["Brandbook (PDF)", "Figma design", "Sitemap & flows", "Copy guide", "UI system"];

  return (
    <div className="space-y-3">
      <Anim>
        <div className="rounded-xl border border-gold/20 bg-graphite/60 p-4">
          <p className="font-mono text-[0.55rem] uppercase tracking-[0.22em] text-faint">{es ? "Posicionamiento" : "Positioning"}</p>
          <p className="mt-2 font-serif text-lg font-light italic leading-snug text-pearl">
            {es
              ? "“La opción premium e inevitable de tu sector — no una más.”"
              : "“The premium, inevitable choice in your market — not just another one.”"}
          </p>
        </div>
      </Anim>

      <div className="grid gap-3 md:grid-cols-2">
        <Anim delay={0.05}>
          <Block title={es ? "Sistema de color" : "Color system"} icon={Palette} accent={accent}>
            <div className="flex gap-1.5">
              {SWATCHES.map((s) => (
                <div key={s.n} className="flex-1">
                  <div className="h-12 w-full rounded-md border border-white/5" style={{ background: s.c }} />
                  <p className="mt-1.5 truncate font-mono text-[0.48rem] text-faint">{s.n}</p>
                </div>
              ))}
            </div>
          </Block>
        </Anim>

        <Anim delay={0.1}>
          <Block title={es ? "Escala tipográfica" : "Type scale"} icon={Type} accent={accent}>
            <div className="space-y-2">
              {TYPE_SCALE.map((t) => (
                <div key={t.label} className="flex items-baseline justify-between gap-3 border-b border-line/40 pb-1.5 last:border-0">
                  <span className={`${t.cls} text-pearl`}>{t.sample}</span>
                  <span className="shrink-0 font-mono text-[0.5rem] text-faint">{t.label} · {t.px}px</span>
                </div>
              ))}
            </div>
          </Block>
        </Anim>
      </div>

      <Anim delay={0.15}>
        <Block title={es ? "Mapa de flujos" : "User flow"} icon={Workflow} accent={accent}>
          <div className="flex flex-wrap items-center gap-2">
            {flow.map((f, i) => (
              <span key={f} className="flex items-center gap-2">
                <Node accent={accent}>{f}</Node>
                {i < flow.length - 1 && <ArrowRight size={13} style={{ color: `${accent}99` }} />}
              </span>
            ))}
          </div>
        </Block>
      </Anim>

      <div className="grid gap-3 md:grid-cols-2">
        <Anim delay={0.2}>
          <Block title={es ? "Público objetivo" : "Target personas"} icon={Users} accent={accent}>
            <div className="space-y-2.5">
              {personas.map((p) => (
                <div key={p.t}>
                  <p className="text-xs font-medium text-pearl">{p.t}</p>
                  <p className="text-[0.7rem] text-mist">{p.d}</p>
                </div>
              ))}
            </div>
          </Block>
        </Anim>

        <Anim delay={0.25}>
          <Block title={es ? "Entregables" : "Deliverables"} icon={Target} accent={accent}>
            <div className="grid grid-cols-1 gap-1.5">
              {deliverables.map((d) => (
                <span key={d} className="flex items-center gap-2 text-xs text-mist">
                  <Check size={13} style={{ color: accent }} /> {d}
                </span>
              ))}
            </div>
          </Block>
        </Anim>
      </div>
    </div>
  );
}

/* ============================================================
   02 — PROTOTIPO CINEMÁTICO
   ============================================================ */
function PrototypeBody({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const accent = "#7FA9E6";
  const frames = es ? ["Intro", "Hero", "Servicios", "Reserva"] : ["Intro", "Hero", "Services", "Booking"];
  const interactions = es
    ? [{ i: Layers, t: "Parallax 3D" }, { i: MousePointer, t: "Botones magnéticos" }, { i: Sparkles, t: "Transiciones de página" }, { i: Zap, t: "Scroll cinemático" }, { i: MousePointer, t: "Cursor a medida" }, { i: Sparkles, t: "Microinteracciones" }]
    : [{ i: Layers, t: "3D parallax" }, { i: MousePointer, t: "Magnetic buttons" }, { i: Sparkles, t: "Page transitions" }, { i: Zap, t: "Cinematic scroll" }, { i: MousePointer, t: "Custom cursor" }, { i: Sparkles, t: "Microinteractions" }];

  return (
    <div className="space-y-3">
      {/* live-ish hero frame */}
      <Anim>
        <div className="overflow-hidden rounded-xl border border-line bg-obsidian/60">
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <span className="h-2 w-2 rounded-full" style={{ background: accent }} />
            <span className="h-2 w-2 rounded-full bg-gold/60" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="ml-2 font-mono text-[0.55rem] text-faint">preview.tuempresa.com</span>
            <span className="ml-auto flex items-center gap-1 font-mono text-[0.5rem] text-faint">
              <motion.span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} animate={{ opacity: [1, 0.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }} />
              {es ? "navegable" : "interactive"}
            </span>
          </div>
          <div className="relative flex h-48 items-center justify-center" style={{ background: `radial-gradient(120% 120% at 70% 0%, ${accent}22, transparent 55%), linear-gradient(160deg,#120d09,#0a0705)` }}>
            <motion.div
              className="h-24 w-24 rounded-full"
              style={{ background: `radial-gradient(circle at 35% 30%, ${accent}, #c9a96a55, transparent 70%)`, boxShadow: `0 0 70px ${accent}66` }}
              animate={{ y: [0, -8, 0], scale: [1, 1.04, 1] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute bottom-5 left-5">
              <motion.div className="h-2.5 w-32 rounded bg-pearl/80" initial={{ width: 0 }} animate={{ width: 128 }} transition={{ duration: 0.8, delay: 0.3 }} />
              <motion.div className="mt-2 h-2 w-20 rounded bg-pearl/30" initial={{ width: 0 }} animate={{ width: 80 }} transition={{ duration: 0.8, delay: 0.5 }} />
              <div className="mt-3 h-6 w-24 rounded-full" style={{ background: accent }} />
            </div>
          </div>
          {/* scrub bar */}
          <div className="flex items-center gap-2 border-t border-line px-3 py-2">
            <span className="h-1 flex-1 overflow-hidden rounded-full bg-smoke/70">
              <motion.span className="block h-full rounded-full" style={{ background: accent }} animate={{ width: ["10%", "90%", "10%"] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
            </span>
            <span className="font-mono text-[0.5rem] text-faint">00:12</span>
          </div>
        </div>
      </Anim>

      {/* prototype board */}
      <Anim delay={0.1}>
        <Block title={es ? "Prototipo navegable · pantallas conectadas" : "Navigable prototype · linked screens"} icon={Workflow} accent={accent}>
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            {frames.map((f, i) => (
              <span key={f} className="flex items-center gap-2">
                <div className="w-24 shrink-0 rounded-lg border border-line bg-graphite/60 p-1.5">
                  <div className="h-1.5 w-2/3 rounded" style={{ background: `${accent}99` }} />
                  <div className="mt-1 h-1 w-full rounded bg-white/10" />
                  <div className="mt-1 h-1 w-3/4 rounded bg-white/10" />
                  <div className="mt-2 h-5 rounded" style={{ background: `${accent}22` }} />
                  <p className="mt-1 text-center font-mono text-[0.5rem] text-faint">{f}</p>
                </div>
                {i < frames.length - 1 && <ArrowRight size={13} style={{ color: `${accent}99` }} />}
              </span>
            ))}
          </div>
        </Block>
      </Anim>

      {/* interaction spec */}
      <Anim delay={0.18}>
        <Block title={es ? "Spec de interacciones" : "Interaction spec"} icon={Sparkles} accent={accent}>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {interactions.map((it) => (
              <span key={it.t} className="flex items-center gap-2 rounded-lg border border-line bg-graphite/40 px-2.5 py-2 text-[0.7rem] text-mist">
                <it.i size={13} style={{ color: accent }} /> {it.t}
              </span>
            ))}
          </div>
        </Block>
      </Anim>

      <Anim delay={0.24}>
        <div className="flex flex-wrap gap-2">
          {["Figma", "Framer Motion", "Lottie", "Lenis", "GSAP"].map((s) => <Chip key={s} accent={accent}>{s}</Chip>)}
        </div>
      </Anim>
    </div>
  );
}

/* ============================================================
   03 — INGENIERÍA & IA
   ============================================================ */
function Gauge({ value, label, accent }: { value: number; label: string; accent: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="relative h-[64px] w-[64px]">
        <svg viewBox="0 0 64 64" className="h-full w-full -rotate-90">
          <circle cx="32" cy="32" r="26" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4" />
          <motion.circle
            cx="32" cy="32" r="26" fill="none" stroke={accent} strokeWidth="4" strokeLinecap="round"
            initial={{ pathLength: 0 }} animate={{ pathLength: value / 100 }} transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
          />
        </svg>
        <span className="absolute inset-0 flex items-center justify-center font-serif text-base font-light" style={{ color: accent }}>
          <Counter to={value} duration={1.6} />
        </span>
      </div>
      <span className="mt-1.5 max-w-[10ch] text-center font-mono text-[0.48rem] uppercase tracking-wide text-faint">{label}</span>
    </div>
  );
}

function EngineeringBody({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const accent = "#37C8E0";
  const scores = es ? ["Performance", "Accesibilidad", "SEO", "Best Practices"] : ["Performance", "Accessibility", "SEO", "Best Practices"];
  const arch = es
    ? [{ i: Globe, t: "Cliente · Next.js" }, { i: Server, t: "Edge API" }, { i: Database, t: "Supabase" }, { i: Cpu, t: "Claude / IA" }]
    : [{ i: Globe, t: "Client · Next.js" }, { i: Server, t: "Edge API" }, { i: Database, t: "Supabase" }, { i: Cpu, t: "Claude / AI" }];
  const pipe = es ? ["commit", "build", "test", "deploy"] : ["commit", "build", "test", "deploy"];

  return (
    <div className="space-y-3">
      {/* code editor */}
      <Anim>
        <div className="overflow-hidden rounded-xl border border-line bg-[#0c0a08]">
          <div className="flex items-center gap-3 border-b border-line px-3 py-2">
            <div className="flex gap-1.5">
              <span className="h-2 w-2 rounded-full bg-down/80" />
              <span className="h-2 w-2 rounded-full bg-gold/70" />
              <span className="h-2 w-2 rounded-full bg-up/70" />
            </div>
            <div className="flex gap-1 text-[0.55rem]">
              <span className="rounded px-2 py-0.5 font-mono" style={{ background: `${accent}1f`, color: accent }}>route.ts</span>
              <span className="rounded px-2 py-0.5 font-mono text-faint">agent.ts</span>
            </div>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-[0.7rem] leading-relaxed">
{<code>
  <span style={{ color: "#c586c0" }}>export const</span> <span style={{ color: "#9cdcfe" }}>runtime</span> = <span style={{ color: "#ce9178" }}>{`"edge"`}</span>;{"\n"}
  <span style={{ color: "#c586c0" }}>export async function</span> <span style={{ color: "#dcdcaa" }}>POST</span>(<span style={{ color: "#9cdcfe" }}>req</span>) {"{"}{"\n"}
  {"  "}<span style={{ color: "#c586c0" }}>const</span> stream = <span style={{ color: "#c586c0" }}>await</span> <span style={{ color: "#9cdcfe" }}>claude</span>.<span style={{ color: "#dcdcaa" }}>messages</span>.<span style={{ color: "#dcdcaa" }}>stream</span>({"{"}{"\n"}
  {"    "}<span style={{ color: "#9cdcfe" }}>model</span>: <span style={{ color: "#ce9178" }}>{`"claude-opus-4-8"`}</span>,{"\n"}
  {"    "}<span style={{ color: "#9cdcfe" }}>tools</span>, <span style={{ color: "#9cdcfe" }}>messages</span>,{"\n"}
  {"  "}{"}"});{"\n"}
  {"  "}<span style={{ color: "#c586c0" }}>return</span> <span style={{ color: "#9cdcfe" }}>stream</span>.<span style={{ color: "#dcdcaa" }}>toResponse</span>();{"\n"}
  {"}"}
</code>}
          </pre>
        </div>
      </Anim>

      {/* architecture */}
      <Anim delay={0.08}>
        <Block title={es ? "Arquitectura" : "Architecture"} icon={Workflow} accent={accent}>
          <div className="flex items-center justify-between gap-1.5">
            {arch.map((a, i) => (
              <span key={a.t} className="flex flex-1 items-center gap-1.5">
                <span className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-line bg-graphite/50 px-1 py-2.5 text-center">
                  <a.i size={15} style={{ color: accent }} />
                  <span className="text-[0.58rem] leading-tight text-mist">{a.t}</span>
                </span>
                {i < arch.length - 1 && <ArrowRight size={12} className="shrink-0" style={{ color: `${accent}99` }} />}
              </span>
            ))}
          </div>
        </Block>
      </Anim>

      {/* lighthouse */}
      <Anim delay={0.14}>
        <Block title="Lighthouse" icon={Zap} accent={accent}>
          <div className="grid grid-cols-4 gap-2">
            {scores.map((s) => <Gauge key={s} value={100} label={s} accent={accent} />)}
          </div>
        </Block>
      </Anim>

      {/* ci/cd pipeline */}
      <Anim delay={0.2}>
        <Block title="CI/CD" icon={GitCommit} accent={accent}>
          <div className="flex items-center gap-1.5">
            {pipe.map((p, i) => (
              <span key={p} className="flex flex-1 items-center gap-1.5">
                <span className="flex flex-1 items-center justify-center gap-1.5 rounded-md border bg-graphite/40 py-1.5 text-[0.62rem] text-pearl" style={{ borderColor: `${accent}33` }}>
                  <Check size={11} style={{ color: "#8FB77A" }} /> {p}
                </span>
                {i < pipe.length - 1 && <span className="h-px w-3 shrink-0" style={{ background: `${accent}66` }} />}
              </span>
            ))}
          </div>
        </Block>
      </Anim>

      <Anim delay={0.26}>
        <div className="flex flex-wrap gap-2">
          {["Next.js 15", "TypeScript", "Supabase", "Anthropic", "Stripe", "Vercel"].map((s) => <Chip key={s} accent={accent}>{s}</Chip>)}
        </div>
      </Anim>
    </div>
  );
}

/* ============================================================
   04 — LANZAMIENTO & CRECIMIENTO
   ============================================================ */
function Spark({ data, accent }: { data: number[]; accent: string }) {
  const max = Math.max(...data);
  const w = 64, h = 20, step = w / (data.length - 1);
  const pts = data.map((d, i) => `${(i * step).toFixed(1)},${(h - (d / max) * h).toFixed(1)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="h-5 w-16" preserveAspectRatio="none">
      <polyline points={pts} fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function GrowthBody({ lang }: { lang: Lang }) {
  const es = lang === "es";
  const accent = "#5FD3A0";
  const kpis = [
    { v: 240, p: "+", s: "%", l: es ? "Conversión" : "Conversion", spark: [20, 28, 26, 40, 52, 68, 84] },
    { v: 4.2, s: "x", l: "ROAS", dec: 1, spark: [12, 18, 22, 30, 36, 44, 52] },
    { v: 18.4, s: "k", l: es ? "Usuarios / mes" : "Users / mo", dec: 1, spark: [30, 34, 40, 50, 58, 70, 88] },
  ];
  const revenue = [38, 46, 43, 58, 66, 79, 88, 96];
  const months = ["E", "F", "M", "A", "M", "J", "J", "A"];
  const funnel = es
    ? [{ l: "Visitas", v: 12400, p: 100 }, { l: "Leads", v: 2480, p: 20 }, { l: "Llamadas", v: 620, p: 5 }, { l: "Clientes", v: 149, p: 1.2 }]
    : [{ l: "Visits", v: 12400, p: 100 }, { l: "Leads", v: 2480, p: 20 }, { l: "Calls", v: 620, p: 5 }, { l: "Clients", v: 149, p: 1.2 }];
  const channels = [{ l: "Meta Ads", i: Megaphone, p: 62 }, { l: "SEO", i: Search, p: 26 }, { l: es ? "Directo" : "Direct", i: Globe, p: 12 }];

  // revenue area path
  const W = 320, H = 90, max = Math.max(...revenue), step = W / (revenue.length - 1);
  const pts = revenue.map((d, i) => [i * step, H - (d / max) * (H - 8)] as const);
  const line = pts.map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");
  const area = `${line} L ${W} ${H} L 0 ${H} Z`;

  return (
    <div className="space-y-3">
      {/* KPI cards */}
      <div className="grid grid-cols-3 gap-2">
        {kpis.map((k, idx) => (
          <Anim key={k.l} delay={idx * 0.05}>
            <div className="rounded-xl border border-line bg-obsidian/50 p-3">
              <div className="flex items-center justify-between">
                <span className="flex items-baseline">
                  {k.p && <span className="font-serif text-lg font-light" style={{ color: accent }}>{k.p}</span>}
                  <span className="font-serif text-2xl font-light" style={{ color: accent }}>
                    <Counter to={k.v} duration={1.8} decimals={k.dec ?? 0} />
                  </span>
                  <span className="font-serif text-base font-light" style={{ color: accent }}>{k.s}</span>
                </span>
                <Spark data={k.spark} accent={accent} />
              </div>
              <p className="mt-1 flex items-center gap-1 font-mono text-[0.52rem] uppercase tracking-wide text-faint">
                <TrendingUp size={10} style={{ color: accent }} /> {k.l}
              </p>
            </div>
          </Anim>
        ))}
      </div>

      {/* revenue area chart */}
      <Anim delay={0.12}>
        <Block title={es ? "Ingresos · 8 meses" : "Revenue · 8 months"} icon={TrendingUp} accent={accent}>
          <svg viewBox={`0 0 ${W} ${H + 14}`} className="w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={accent} stopOpacity="0.45" />
                <stop offset="100%" stopColor={accent} stopOpacity="0" />
              </linearGradient>
            </defs>
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="rgba(255,255,255,0.05)" strokeWidth="1" />
            ))}
            <motion.path d={area} fill="url(#rev)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 0.3 }} />
            <motion.path d={line} fill="none" stroke={accent} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }} />
            {months.map((m, i) => (
              <text key={i} x={i * step} y={H + 11} fontSize="7" fill="#8c7e6c" fontFamily="monospace" textAnchor={i === 0 ? "start" : i === months.length - 1 ? "end" : "middle"}>{m}</text>
            ))}
          </svg>
        </Block>
      </Anim>

      <div className="grid gap-3 md:grid-cols-2">
        {/* funnel */}
        <Anim delay={0.18}>
          <Block title={es ? "Embudo de conversión" : "Conversion funnel"} icon={Target} accent={accent}>
            <div className="space-y-1.5">
              {funnel.map((f) => (
                <div key={f.l}>
                  <div className="mb-0.5 flex items-center justify-between text-[0.62rem]">
                    <span className="text-mist">{f.l}</span>
                    <span className="font-mono text-pearl">{f.v.toLocaleString("es-ES")}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-smoke/70">
                    <motion.div className="h-full rounded-full" style={{ background: accent }} initial={{ width: 0 }} animate={{ width: `${f.p}%` }} transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }} />
                  </div>
                </div>
              ))}
            </div>
          </Block>
        </Anim>

        {/* channels */}
        <Anim delay={0.24}>
          <Block title={es ? "Canales" : "Channels"} icon={Megaphone} accent={accent}>
            <div className="space-y-2.5">
              {channels.map((c) => (
                <div key={c.l} className="flex items-center gap-2">
                  <c.i size={13} className="shrink-0" style={{ color: accent }} />
                  <span className="w-16 shrink-0 text-[0.66rem] text-mist">{c.l}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-smoke/70">
                    <motion.div className="h-full rounded-full" style={{ background: accent }} initial={{ width: 0 }} animate={{ width: `${c.p}%` }} transition={{ duration: 1, delay: 0.1 }} />
                  </div>
                  <span className="w-8 shrink-0 text-right font-mono text-[0.6rem] text-faint">{c.p}%</span>
                </div>
              ))}
            </div>
          </Block>
        </Anim>
      </div>

      {/* a/b winner */}
      <Anim delay={0.3}>
        <div className="flex items-center gap-3 rounded-xl border bg-graphite/50 p-3" style={{ borderColor: `${accent}33` }}>
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full" style={{ background: `${accent}22` }}>
            <Sparkles size={15} style={{ color: accent }} />
          </span>
          <p className="text-xs text-mist">
            {es
              ? "Test A/B ganador: la variante B subió la conversión un +37%. Se despliega y se sigue optimizando solo."
              : "Winning A/B test: variant B lifted conversion by +37%. Auto-deployed and continuously optimized."}
          </p>
        </div>
      </Anim>
    </div>
  );
}

/* ============================================================ */

export const EXAMPLES: StepExample[] = [
  {
    accent: "#E0C181",
    deliverable: {
      es: "Brandbook + diseño en Figma + mapa de flujos, personas y sistema de UI.",
      en: "Brandbook + Figma design + flow map, personas and UI system.",
    },
    Body: StrategyBody,
  },
  {
    accent: "#7FA9E6",
    deliverable: {
      es: "Prototipo navegable real + spec de animaciones + walkthrough en vídeo.",
      en: "Real navigable prototype + animation spec + video walkthrough.",
    },
    Body: PrototypeBody,
  },
  {
    accent: "#37C8E0",
    deliverable: {
      es: "Repo en producción con CI/CD, IA integrada, arquitectura edge y 100 en Lighthouse.",
      en: "Production repo with CI/CD, integrated AI, edge architecture and 100s on Lighthouse.",
    },
    Body: EngineeringBody,
  },
  {
    accent: "#5FD3A0",
    deliverable: {
      es: "Deploy + panel de métricas en vivo, embudo, canales y optimización continua.",
      en: "Deploy + live metrics dashboard, funnel, channels and continuous optimization.",
    },
    Body: GrowthBody,
  },
];

/** Reusable success-bullet for the modal header. */
export function DeliverableTag({ children, accent }: { children: ReactNode; accent: string }) {
  return (
    <span className="flex items-start gap-2 text-sm text-mist">
      <Check size={15} className="mt-0.5 shrink-0" style={{ color: accent }} />
      {children}
    </span>
  );
}
