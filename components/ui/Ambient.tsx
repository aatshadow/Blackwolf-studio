/** Fixed filmic background: soft vignette + warm drifting champagne/amber
 *  glow so every section reads as warm & cinematic rather than flat black. */
export default function Ambient() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 80% at 50% -10%, rgba(224,193,129,0.10), transparent 52%), radial-gradient(90% 60% at 100% 100%, rgba(201,138,86,0.07), transparent 55%), radial-gradient(80% 60% at 0% 90%, rgba(201,169,106,0.05), transparent 55%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          background:
            "radial-gradient(150% 130% at 50% 45%, transparent 58%, rgba(8,5,3,0.5) 100%)",
        }}
      />
    </div>
  );
}
