import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navItems = [
  { id: "about", label: "About", href: "/#about" },
  { id: "services", label: "Services", href: "/#services" },
  { id: "education", label: "Education", href: "/#education" },
  { id: "projects", label: "Projects", href: "/#projects" },
  { id: "certificates", label: "Certificates", href: "/#certificates" },
];

export default function Navbar({ theme, onToggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const [homeSection, setHomeSection] = useState("");
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") return;

    const ids = navItems.map((item) => item.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]) {
          setHomeSection(visible[0].target.id);
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: [0.1, 0.4] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [location.pathname]);

  const activeSection =
    location.pathname === "/projects"
      ? "projects"
      : location.pathname === "/certificates"
        ? "certificates"
        : location.pathname === "/"
          ? homeSection
          : "";

  const ThemeIcon = theme === "dark" ? Sun : Moon;

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[var(--bg-chrome-glass)] backdrop-blur-sm border-b border-[var(--border-hairline)] transition-colors duration-200">
        <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between gap-6">
          <a
            href="/#home"
            className="text-[var(--text-primary)] font-medium text-[17px] tracking-[-0.01em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-sm"
          >
            K TECH
          </a>

          <nav className="hidden md:flex items-center gap-6" aria-label="Primary">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  className={`text-sm transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)] rounded-sm ${
                    isActive
                      ? "text-[var(--text-primary)] font-medium"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex items-center justify-center h-9 w-9 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)] hover:border-[var(--border-strong)] transition-colors duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
              title={theme === "dark" ? "Light theme" : "Dark theme"}
            >
              <ThemeIcon size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>

            <a
              href="/#contact"
              className="hidden md:inline-flex items-center justify-center h-9 px-4 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] text-sm font-medium transition-colors duration-150 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              Contact
            </a>

            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="md:hidden inline-flex items-center justify-center h-9 w-9 rounded-lg bg-[var(--bg-card)] text-[var(--text-primary)] border border-[var(--border-hairline)] hover:bg-[var(--bg-raised)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              aria-label="Open menu"
              aria-expanded={isOpen}
            >
              <Menu size={16} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 transition-opacity duration-200 md:hidden ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!isOpen}
      >
        <div
          onClick={() => setIsOpen(false)}
          className="absolute inset-0 bg-black/50"
        />

        <aside
          className={`absolute top-0 right-0 w-72 h-full bg-[var(--bg-chrome)] border-l border-[var(--border-hairline)] p-6 flex flex-col justify-between transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[var(--border-hairline)]">
              <span className="text-[var(--text-primary)] font-medium text-base">
                K TECH
              </span>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-[var(--bg-card)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] border border-[var(--border-hairline)] transition-colors duration-150 cursor-pointer"
                aria-label="Close menu"
              >
                <X size={16} strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <nav className="mt-6 flex flex-col gap-1" aria-label="Mobile">
              {[...navItems, { id: "contact", label: "Contact", href: "/#contact" }].map(
                (item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className="h-9 px-3 rounded-lg flex items-center text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised)] transition-colors duration-150"
                  >
                    {item.label}
                  </a>
                )
              )}

              <div className="my-3 border-t border-[var(--border-hairline)]" />

              <Link
                to="/projects"
                onClick={() => setIsOpen(false)}
                className="h-9 px-3 rounded-lg flex items-center text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised)] transition-colors duration-150"
              >
                All projects
              </Link>
              <Link
                to="/certificates"
                onClick={() => setIsOpen(false)}
                className="h-9 px-3 rounded-lg flex items-center text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-raised)] transition-colors duration-150"
              >
                All certificates
              </Link>
            </nav>
          </div>

          <div className="pt-4 border-t border-[var(--border-hairline)]">
            <a
              href="/#contact"
              onClick={() => setIsOpen(false)}
              className="w-full h-10 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] text-sm font-medium flex items-center justify-center transition-colors duration-150"
            >
              Get in touch
            </a>
          </div>
        </aside>
      </div>
    </>
  );
}
