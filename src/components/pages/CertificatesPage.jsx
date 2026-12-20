import { useState } from "react";
import { ArrowLeft, ArrowUpRight, Search } from "lucide-react";
import { Link } from "react-router-dom";
import certificates from "../main/certificates/certificatesData";

const years = ["All", "2026", "2025"];

export default function CertificatesPage() {
  const [query, setQuery] = useState("");
  const [selectedYear, setSelectedYear] = useState("All");

  const normalized = query.trim().toLowerCase();
  const visibleCertificates = certificates.filter((cert) => {
    const matchesYear = selectedYear === "All" || cert.year === selectedYear;
    const matchesQuery =
      !normalized ||
      cert.title.toLowerCase().includes(normalized) ||
      cert.issuer.toLowerCase().includes(normalized);
    return matchesYear && matchesQuery;
  });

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

          <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[var(--border-hairline)]">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-4xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                Certifications & credentials
              </h1>
              <p className="text-sm text-[var(--text-secondary)]">
                Completed coursework, bootcamps, and technical competitions
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-hairline)]">
                {years.map((year) => {
                  const active = selectedYear === year;
                  return (
                    <button
                      key={year}
                      type="button"
                      onClick={() => setSelectedYear(year)}
                      className={`h-7 px-2.5 rounded-lg font-mono text-xs transition-colors duration-150 cursor-pointer ${
                        active
                          ? "bg-[var(--bg-raised)] text-[var(--text-primary)] border border-[var(--border-hairline)]"
                          : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-transparent"
                      }`}
                    >
                      {year}
                    </button>
                  );
                })}
              </div>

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
                  aria-label="Search certificates"
                  className="h-9 w-44 sm:w-52 bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-lg pl-9 pr-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors duration-150"
                />
              </div>

              <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums shrink-0">
                {visibleCertificates.length} / {certificates.length}
              </span>
            </div>
          </header>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {visibleCertificates.map((certificate) => (
            <article
              key={certificate.id}
              className="group bg-[var(--bg-card)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] rounded-xl p-3 transition-colors duration-150"
              style={{ boxShadow: "var(--card-shadow)" }}
            >
              <a
                href={certificate.image}
                target="_blank"
                rel="noreferrer"
                className="block aspect-[1.414/1] overflow-hidden rounded-lg bg-[var(--bg-page)] border border-[var(--border-hairline)]"
                aria-label={`View ${certificate.title} certificate`}
              >
                <img
                  src={certificate.image}
                  alt={`${certificate.title} certificate`}
                  loading="lazy"
                  className="h-full w-full object-cover object-center transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.02]"
                />
              </a>

              <div className="pt-3 px-1 pb-1 space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-sm font-medium text-[var(--text-primary)] leading-snug">
                    {certificate.title}
                  </h2>
                  <a
                    href={certificate.image}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[var(--bg-raised)] border border-[var(--border-hairline)] text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors duration-150"
                    aria-label={`Open ${certificate.title}`}
                  >
                    <ArrowUpRight size={15} strokeWidth={1.5} aria-hidden="true" />
                  </a>
                </div>

                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-[var(--text-secondary)]">{certificate.issuer}</span>
                  <span className="font-mono text-[var(--text-muted)] tabular-nums">
                    {certificate.year}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {visibleCertificates.length === 0 && (
          <p className="text-sm text-[var(--text-muted)] py-8">
            No certificates match "{query}"
          </p>
        )}
      </div>
    </main>
  );
}
