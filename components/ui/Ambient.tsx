/** Fixed filmic background: deep vignette + faint drifting gold/electric
 *  glow so every section reads as cinematic rather than flat black. */
export default function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(201,169,106,0.06), transparent 50%), radial-gradient(100% 60% at 100% 100%, rgba(59,130,246,0.05), transparent 55%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.4]"
        style={{
          background:
            "radial-gradient(140% 120% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </div>
  );
}
