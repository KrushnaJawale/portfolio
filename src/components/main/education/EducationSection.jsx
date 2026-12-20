import { useReveal } from "../../../hooks/useReveal";

export default function EducationSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="education"
      className="scroll-mt-16 bg-[var(--bg-page)] text-[var(--text-primary)] py-16 md:py-24 border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div
        ref={ref}
        className={`reveal-section ${visible ? "is-visible" : ""} max-w-6xl mx-auto px-6 space-y-8`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
              03 · Education
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              Academic background
            </h2>
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-md">
            Formal degree studies alongside specialized software engineering training
          </p>
        </div>

        <div
          className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <div className="space-y-1.5">
            <h3 className="text-lg font-medium text-[var(--text-primary)]">
              Bachelor of Engineering in Computer Engineering
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">
              Sinhgad Institute of Technology, Lonavala
            </p>
          </div>

          <div className="flex sm:flex-col sm:items-end justify-between gap-2 shrink-0">
            <span className="font-mono text-sm tabular-nums text-[var(--text-primary)]">
              2024 – 2028
            </span>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-secondary)]">
              <span
                className="live-dot h-1.5 w-1.5 rounded-full bg-[var(--positive)]"
                aria-hidden="true"
              />
              In progress
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
