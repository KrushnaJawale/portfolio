import { useState } from "react";
import {
  Code2,
  Palette,
  Smartphone,
  Layers,
  Server,
  Database,
  Globe,
  Cpu,
  Layout,
  Workflow,
  Cloud,
  ShieldCheck,
  Zap,
  TestTube,
  GitBranch,
  Bot,
} from "lucide-react";
import { useReveal } from "../../../hooks/useReveal";

const services = [
  { id: 1, title: "Frontend development", category: "Frontend", icon: Code2 },
  { id: 2, title: "UI/UX design", category: "Frontend", icon: Palette },
  { id: 3, title: "Mobile apps", category: "Frontend", icon: Smartphone },
  { id: 4, title: "Full-stack apps", category: "Backend", icon: Layers },
  { id: 5, title: "Backend APIs", category: "Backend", icon: Server },
  { id: 6, title: "Databases", category: "Backend", icon: Database },
  { id: 7, title: "Web apps", category: "Frontend", icon: Globe },
  { id: 8, title: "Integrations", category: "Backend", icon: Cpu },
  { id: 9, title: "UI kits", category: "Frontend", icon: Layout },
  { id: 10, title: "AI workflows", category: "Cloud & AI", icon: Workflow },
  { id: 11, title: "Cloud & DevOps", category: "Cloud & AI", icon: Cloud },
  { id: 12, title: "Web security", category: "Cloud & AI", icon: ShieldCheck },
  { id: 13, title: "Speed optimization", category: "Frontend", icon: Zap },
  { id: 14, title: "QA & testing", category: "Cloud & AI", icon: TestTube },
  { id: 15, title: "CI/CD pipelines", category: "Cloud & AI", icon: GitBranch },
  { id: 16, title: "AI chatbots", category: "Cloud & AI", icon: Bot },
];

const categories = ["All", "Frontend", "Backend", "Cloud & AI"];

export default function ServicesSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [ref, visible] = useReveal();

  const filtered =
    activeCategory === "All"
      ? services
      : services.filter((s) => s.category === activeCategory);

  return (
    <section
      id="services"
      className="scroll-mt-16 bg-[var(--bg-page)] text-[var(--text-primary)] py-16 md:py-24 border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div
        ref={ref}
        className={`reveal-section ${visible ? "is-visible" : ""} max-w-6xl mx-auto px-6 space-y-8`}
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
              02 · Services
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              Engineering & design capabilities
            </h2>
          </div>

          <div
            className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] self-start md:self-auto"
            role="tablist"
            aria-label="Filter capabilities"
          >
            {categories.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`h-8 px-3 rounded-lg text-xs font-medium transition-colors duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[var(--bg-raised)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {filtered.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="h-12 px-4 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)]/50 flex items-center gap-3 transition-colors duration-150"
                style={{ boxShadow: "var(--card-shadow)" }}
              >
                <span className="w-5 flex items-center justify-center shrink-0 text-[var(--text-muted)]">
                  <Icon size={16} strokeWidth={1.5} aria-hidden="true" />
                </span>
                <span className="text-sm font-normal text-[var(--text-primary)] truncate">
                  {service.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
