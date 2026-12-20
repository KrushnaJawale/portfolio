import { Layers, Terminal, ArrowRight } from "lucide-react";
import { useReveal } from "../../../hooks/useReveal";

const capabilities = [
  {
    title: "Full-stack development",
    description:
      "Responsive React interfaces paired with structured state management and clean API contracts.",
    icon: Layers,
  },
  {
    title: "Backend & applied systems",
    description:
      "REST APIs, relational schemas, and practical automation built with Python, Flask, Java, and SQL.",
    icon: Terminal,
  },
];

export default function AboutSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="about"
      className="scroll-mt-16 bg-[var(--bg-page)] text-[var(--text-primary)] py-16 md:py-24 border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div
        ref={ref}
        className={`reveal-section ${visible ? "is-visible" : ""} max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
      >
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
              01 · About
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              Turning ideas into working software
            </h2>
          </div>

          <p className="text-base text-[var(--text-secondary)] leading-relaxed max-w-2xl">
            I am Krushna Jawale, a Computer Engineering student and software developer who builds practical web applications from database schema to user interface. I work regularly with Python, Java, Flask, SQL, JavaScript, and React, and I am expanding into Spring Boot, cloud deployment, and software architecture.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] rounded-xl p-5 space-y-3 transition-colors duration-150"
                  style={{ boxShadow: "var(--card-shadow)" }}
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-secondary)]">
                    <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="text-base font-medium text-[var(--text-primary)]">
                    {item.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors duration-150"
            >
              <span>See recent projects</span>
              <ArrowRight
                size={16}
                strokeWidth={1.5}
                className="transition-transform duration-150 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <div
            className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-2xl p-3"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div className="aspect-[4/3] lg:aspect-[4/4.2] overflow-hidden rounded-xl bg-[var(--bg-page)]">
              <img
                src="/owner.png"
                alt="Krushna Jawale seated at his desk"
                className="w-full h-full object-cover object-top"
              />
            </div>
            <div className="px-2 pt-3 pb-1 flex items-center justify-between gap-4 text-xs">
              <span className="text-[var(--text-secondary)]">Krushna Jawale</span>
              <span className="font-mono text-[var(--text-muted)]">Pune, IN</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
