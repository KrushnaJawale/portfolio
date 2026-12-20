import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[var(--bg-chrome)] text-[var(--text-secondary)] border-t border-[var(--border-hairline)] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-5 space-y-3">
          <div className="text-[var(--text-primary)] font-medium text-base">
            K TECH
          </div>
          <p className="text-sm text-[var(--text-secondary)] max-w-sm leading-relaxed">
            Portfolio of Krushna Jawale, Computer Engineering student and full-stack developer based in Pune, India.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3">
          <h3 className="text-sm font-medium text-[var(--text-primary)]">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a href="/#about" className="hover:text-[var(--text-primary)] transition-colors duration-150">
                About
              </a>
            </li>
            <li>
              <a href="/#services" className="hover:text-[var(--text-primary)] transition-colors duration-150">
                Services
              </a>
            </li>
            <li>
              <a href="/#education" className="hover:text-[var(--text-primary)] transition-colors duration-150">
                Education
              </a>
            </li>
            <li>
              <Link to="/projects" className="hover:text-[var(--text-primary)] transition-colors duration-150">
                All projects
              </Link>
            </li>
            <li>
              <Link to="/certificates" className="hover:text-[var(--text-primary)] transition-colors duration-150">
                All certificates
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3">
          <h3 className="text-sm font-medium text-[var(--text-primary)]">Direct contact</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href="mailto:krushnajawaleatwork@gmail.com"
                className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 break-all"
              >
                krushnajawaleatwork@gmail.com
              </a>
            </li>
            <li className="text-[var(--text-muted)]">Pune, Maharashtra, India</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[var(--border-hairline)]">
        <div className="max-w-6xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[var(--text-muted)]">
          <p className="font-mono tabular-nums">© 2026 Krushna Jawale · K TECH</p>
          <a href="/#home" className="hover:text-[var(--text-primary)] transition-colors duration-150">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
