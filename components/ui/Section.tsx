import type { ReactNode } from "react";

/** Consistent section shell: vertical rhythm + max-width container.
 *  Optional eyebrow (mono uppercase) and section index. */
export default function Section({
  id,
  eyebrow,
  index,
  children,
  className = "",
  container = true,
}: {
  id?: string;
  eyebrow?: string;
  index?: string;
  children: ReactNode;
  className?: string;
  container?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative py-24 md:py-36 ${className}`}
    >
      {(eyebrow || index) && (
        <div className="mx-auto mb-12 flex max-w-7xl items-center justify-between gap-4 px-6 md:px-10">
          {eyebrow && (
            <div className="flex items-center gap-3">
              <span className="h-px w-10 bg-gold/60" />
              <span className="eyebrow">{eyebrow}</span>
            </div>
          )}
          {index && (
            <span className="font-mono text-xs text-faint">{index}</span>
          )}
        </div>
      )}
      {container ? (
        <div className="mx-auto max-w-7xl px-6 md:px-10">{children}</div>
      ) : (
        children
      )}
    </section>
  );
}
