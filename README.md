# Black Wolf Studio — Showcase site

The 2M€-looking escaparate for Black Wolf's design & development studio. Drives Meta Ads
traffic into a "Reserva Ahora" call-booking form.

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion ·
React Three Fiber + drei + postprocessing (3D hero) · Lenis (smooth scroll).

## Run

```bash
npm install --legacy-peer-deps   # already done
npm run dev                      # http://localhost:3000
npm run build && npm start       # production
```

## Highlights

- **Imperial Obsidian** art direction — OLED black, champagne gold, electric-blue "live" accents.
- **3D hero** — faceted gold wolf sigil, orbiting rings, dust field, bloom (`components/three/HeroScene.tsx`).
- **Case-study filmstrip** — horizontal scroll-jacked panels; the background morphs to each
  project's real palette (`components/sections/Showcase.tsx`, data in `lib/projects.ts`).
- **Bilingual ES/EN** — toggle in the nav; copy lives per-component in `COPY = { es, en }`
  via `useLang()` (`lib/lang.tsx`).
- **Booking** — multi-step form → `POST /api/reserva`. Set `RESEND_API_KEY` to email; otherwise
  submissions are logged. See `.env.local.example`.

## Content

`lib/projects.ts` holds the 10 hero case studies + the archive grid. Edit there to add/rename
projects or tweak palettes. Client-confidential work is anonymized per the "mezcla inteligente" rule.
