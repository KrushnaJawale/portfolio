import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import projects from "./projectsData";
import { useReveal } from "../../../hooks/useReveal";

const featuredProjects = projects.slice(0, 4);

function formatHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectsSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="projects"
      className="scroll-mt-16 bg-[var(--bg-page)] text-[var(--text-primary)] py-16 md:py-24 border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div
        ref={ref}
        className={`reveal-section ${visible ? "is-visible" : ""} max-w-6xl mx-auto px-6 space-y-8`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
              04 · Projects
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              Selected work
            </h2>
          </div>

          <Link
            to="/projects"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <span>Browse all {projects.length} projects</span>
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {featuredProjects.map((project, index) => (
            <article
              key={project.id}
              className="group bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] rounded-xl p-3 transition-colors duration-150"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="block aspect-video overflow-hidden rounded-lg bg-[var(--bg-page)] border border-[var(--border-hairline)]"
                aria-label={`Open ${project.title}`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} preview`}
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </a>

              <div className="pt-3 px-1 pb-1 flex items-center justify-between gap-4">
                <div className="flex items-baseline gap-3 min-w-0">
                  <span className="font-mono text-xs text-[var(--accent-text)] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h3 className="text-base font-medium text-[var(--text-primary)] truncate">
                      {project.title}
                    </h3>
                    <p className="font-mono text-xs text-[var(--text-muted)] truncate">
                      {formatHost(project.url)}
                    </p>
                  </div>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="h-8 w-8 rounded-lg bg-[var(--bg-raised)] border border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] flex items-center justify-center shrink-0 transition-colors duration-150"
                  aria-label={`Visit ${project.title}`}
                >
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
