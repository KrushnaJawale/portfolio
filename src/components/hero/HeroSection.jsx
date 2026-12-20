import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import projects from "../main/projects/projectsData";
import certificates from "../main/certificates/certificatesData";

const showcaseProjects = projects.slice(0, 4);

function formatHost(url) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function getPuneTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export default function HeroSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [puneTime, setPuneTime] = useState(getPuneTime);
  const currentProject = showcaseProjects[activeIndex];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPuneTime(getPuneTime());
    }, 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev === showcaseProjects.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? showcaseProjects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === showcaseProjects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="home"
      className="bg-[var(--bg-page)] text-[var(--text-primary)] pt-28 pb-16 md:pt-36 md:pb-24 border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div
            className="enter-rise inline-flex items-center gap-2.5 text-xs font-mono text-[var(--text-secondary)] tabular-nums"
            style={{ animationDelay: "0ms" }}
          >
            <span
              className="live-dot h-2 w-2 rounded-full bg-[var(--positive)]"
              aria-hidden="true"
            />
            <span>
              Krushna Jawale · Pune, IN{puneTime ? ` · ${puneTime} IST` : ""}
            </span>
          </div>

          <h1
            className="enter-rise text-[36px] sm:text-[48px] lg:text-[56px] font-medium leading-[1.06] tracking-[-0.03em] text-[var(--text-primary)]"
            style={{ animationDelay: "50ms" }}
          >
            Full-stack developer building web apps and APIs
          </h1>

          <p
            className="enter-rise text-base md:text-lg leading-relaxed text-[var(--text-secondary)] max-w-xl"
            style={{ animationDelay: "100ms" }}
          >
            Computer Engineering student working with Python, Java, Flask, SQL, and React to ship practical software
          </p>

          <div
            className="enter-rise flex flex-wrap items-center gap-3 pt-2"
            style={{ animationDelay: "150ms" }}
          >
            <a
              href="#contact"
              className="h-11 px-5 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Contact</span>
              <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
            </a>

            <Link
              to="/projects"
              className="h-11 px-5 rounded-lg bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-raised)] text-sm font-medium inline-flex items-center gap-2 transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <span>Browse projects</span>
            </Link>
          </div>

          <dl
            className="enter-rise pt-8 border-t border-[var(--border-hairline)] grid grid-cols-3 gap-6 max-w-lg"
            style={{ animationDelay: "200ms" }}
          >
            <div>
              <dt className="text-xs text-[var(--text-muted)]">Shipped projects</dt>
              <dd className="mt-1 text-xl font-medium font-mono tabular-nums text-[var(--text-primary)]">
                {projects.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--text-muted)]">Credentials</dt>
              <dd className="mt-1 text-xl font-medium font-mono tabular-nums text-[var(--text-primary)]">
                {certificates.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[var(--text-muted)]">B.E. timeline</dt>
              <dd className="mt-1 text-xl font-medium font-mono tabular-nums text-[var(--text-primary)]">
                2024–28
              </dd>
            </div>
          </dl>
        </div>

        <div
          className="enter-rise lg:col-span-6"
          style={{ animationDelay: "120ms" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={() => setIsPaused(false)}
        >
          <div
            className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-2xl p-3"
            style={{ boxShadow: "var(--card-shadow)" }}
          >
            <div className="flex items-center justify-between px-2 pb-3">
              <div className="flex items-center gap-2 min-w-0">
                <span className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                  {String(activeIndex + 1).padStart(2, "0")}
                </span>
                <span className="text-xs text-[var(--text-muted)]">/</span>
                <span className="font-mono text-xs text-[var(--text-muted)] truncate">
                  {formatHost(currentProject.url)}
                </span>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="h-7 w-7 rounded-md bg-[var(--bg-raised)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)] flex items-center justify-center transition-colors duration-150 cursor-pointer active:scale-[0.97]"
                  aria-label="Previous project preview"
                >
                  <ChevronLeft size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="h-7 w-7 rounded-md bg-[var(--bg-raised)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)] flex items-center justify-center transition-colors duration-150 cursor-pointer active:scale-[0.97]"
                  aria-label="Next project preview"
                >
                  <ChevronRight size={16} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>
            </div>

            <a
              href={currentProject.url}
              target="_blank"
              rel="noreferrer"
              className="group block aspect-video overflow-hidden rounded-xl bg-[var(--bg-page)] border border-[var(--border-hairline)]"
              aria-label={`Open ${currentProject.title}`}
            >
              <img
                key={currentProject.id}
                src={currentProject.image}
                alt={`${currentProject.title} interface preview`}
                className="enter-rise w-full h-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
              />
            </a>

            <div className="grid grid-cols-4 gap-1.5 px-2 pt-3">
              {showcaseProjects.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="group text-left py-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-sm"
                    aria-label={`Preview ${item.title}`}
                  >
                    <div className="h-[2px] w-full bg-[var(--border-hairline)] overflow-hidden rounded-full">
                      {active && !isPaused ? (
                        <div
                          key={`progress-${activeIndex}`}
                          className="progress-fill h-full w-full bg-[var(--accent)]"
                        />
                      ) : (
                        <div
                          className={`h-full w-full transition-opacity duration-150 ${
                            active ? "bg-[var(--accent)] opacity-100" : "opacity-0"
                          }`}
                        />
                      )}
                    </div>
                    <span
                      className={`mt-1.5 block font-mono text-[11px] truncate transition-colors duration-150 ${
                        active
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-muted)] group-hover:text-[var(--text-secondary)]"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")} {item.title}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-4 px-2 pt-2 pb-1">
              <div>
                <p className="text-sm font-medium text-[var(--text-primary)]">
                  {currentProject.title}
                </p>
                <p className="text-xs text-[var(--text-muted)]">Selected project</p>
              </div>

              <a
                href={currentProject.url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
              >
                <span>Open live</span>
                <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
