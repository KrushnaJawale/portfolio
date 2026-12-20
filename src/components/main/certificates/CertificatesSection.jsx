import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import certificates from "./certificatesData";
import { useReveal } from "../../../hooks/useReveal";

const recentCertificates = certificates.slice(0, 6);

export default function CertificatesSection() {
  const [ref, visible] = useReveal();

  return (
    <section
      id="certificates"
      className="scroll-mt-16 bg-[var(--bg-page)] text-[var(--text-primary)] py-16 md:py-24 border-b border-[var(--border-hairline)] transition-colors duration-200"
    >
      <div
        ref={ref}
        className={`reveal-section ${visible ? "is-visible" : ""} max-w-6xl mx-auto px-6 space-y-8`}
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-3">
            <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
              05 · Certifications
            </p>
            <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
              Verified credentials
            </h2>
          </div>

          <Link
            to="/certificates"
            className="group inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150"
          >
            <span>View all {certificates.length} certificates</span>
            <ArrowRight
              size={16}
              strokeWidth={1.5}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div
          className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-xl divide-y divide-[var(--border-hairline)]"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          {recentCertificates.map((certificate, index) => (
            <a
              key={certificate.id}
              href={certificate.image}
              target="_blank"
              rel="noreferrer"
              className="group px-5 py-4 flex items-center justify-between gap-4 hover:bg-[var(--bg-raised)]/60 transition-colors duration-150 first:rounded-t-xl last:rounded-b-xl"
            >
              <div className="flex items-center gap-4 min-w-0">
                <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums w-6 shrink-0">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--text-primary)] truncate">
                    {certificate.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)] truncate">
                    {certificate.issuer}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 shrink-0">
                <span className="font-mono text-xs text-[var(--text-secondary)] tabular-nums">
                  {certificate.year}
                </span>
                <ArrowUpRight
                  size={16}
                  strokeWidth={1.5}
                  className="text-[var(--text-muted)] group-hover:text-[var(--text-primary)] transition-colors duration-150"
                  aria-hidden="true"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
