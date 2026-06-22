/** Geometric Black Wolf sigil — angular origami-style wolf head.
 *  Inherits currentColor for stroke. */
export default function WolfMark({
  className = "",
  size = 28,
}: {
  className?: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden
    >
      <g
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        {/* ears */}
        <path d="M14 6 L24 22 L18 30 Z" />
        <path d="M50 6 L40 22 L46 30 Z" />
        {/* head / muzzle */}
        <path d="M24 22 L32 18 L40 22 L46 30 L41 44 L32 54 L23 44 L18 30 Z" />
        {/* snout fold */}
        <path d="M32 54 L32 38" />
        <path d="M23 44 L32 38 L41 44" />
        {/* eyes */}
        <path d="M26 31 L30 33" />
        <path d="M38 31 L34 33" />
      </g>
    </svg>
  );
}
