import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import projects from "../main/projects/projectsData";

function formatHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export default function ProjectsPage() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();
  const visibleProjects = normalized
    ? projects.filter(
        (p) =>
          p.title.toLowerCase().includes(normalized) ||
          formatHost(p.url).toLowerCase().includes(normalized)
      )
    : projects;

  return (
    <main className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] px-6 pb-20 pt-28 font-sans transition-colors duration-200">
      <div className="mx-auto max-w-6xl space-y-8">
        <div className="space-y-4">
          <Link
            to="/#home"
            className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
            <span>Back to portfolio</span>
          </Link>

          <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                Projects
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Web applications, student platforms, and backend tools built by Krushna Jawale
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <Search
                  size={16}
                  strokeWidth={1.5}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search"
                  aria-label="Search projects"
                  className="h-9 w-48 sm:w-56 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors duration-150"
                />
              </div>
              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                {visibleProjects.length} / {projects.length}
              </span>
            </div>
          </header>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleProjects.map((project, index) => (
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
                aria-label={`Open ${project.title} project`}
              >
                <img
                  src={project.image}
                  alt={`${project.title} screenshot`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </a>

              <div className="pt-3 px-1 pb-1 flex items-center justify-between gap-3">
                <div className="flex items-baseline gap-2.5 min-w-0">
                  <span className="font-mono text-xs text-[var(--accent-text)] tabular-nums shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0">
                    <h2 className="text-sm font-medium text-[var(--text-primary)] truncate">
                      {project.title}
                    </h2>
                    <p className="font-mono text-xs text-[var(--text-muted)] truncate">
                      {formatHost(project.url)}
                    </p>
                  </div>
                </div>

                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-raised)] border border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-150"
                  aria-label={`Visit ${project.title}`}
                >
                  <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {visibleProjects.length === 0 && (
          <p className="text-sm text-[var(--text-muted)] py-8">
            No projects match "{query}"
          </p>
        )}
      </div>
    </main>
  );
}
