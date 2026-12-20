import { useState } from "react";
import { Mail, MapPin, Check, Copy } from "lucide-react";
import { useReveal } from "../../../hooks/useReveal";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [ref, visible] = useReveal();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("krushnajawaleatwork@gmail.com");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is unavailable
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio inquiry from ${formData.firstName} ${formData.lastName}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.firstName} ${formData.lastName}\nEmail: ${formData.email}\nPhone: ${formData.phone}\n\nMessage:\n${formData.message}`
    );
    const mailtoLink = `mailto:krushnajawaleatwork@gmail.com?subject=${subject}&body=${body}`;

    window.open(mailtoLink);

    setSubmitted(true);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      message: "",
    });
    setTimeout(() => setSubmitted(false), 3000);
  };

  const inputClass =
    "w-full h-10 bg-[var(--bg-page)] border border-[var(--border-hairline)] rounded-lg px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors duration-150";

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-[var(--bg-page)] text-[var(--text-primary)] py-16 md:py-24 transition-colors duration-200"
    >
      <div
        ref={ref}
        className={`reveal-section ${visible ? "is-visible" : ""} max-w-6xl mx-auto px-6`}
      >
        <div
          className="bg-[var(--bg-card)] border border-[var(--border-hairline)] rounded-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          style={{ boxShadow: "var(--card-shadow)" }}
        >
          <div className="lg:col-span-5 bg-[var(--bg-raised)]/50 p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[var(--border-hairline)] flex flex-col justify-between gap-8">
            <div className="space-y-3">
              <p className="font-mono text-xs text-[var(--accent-text)] tabular-nums">
                06 · Contact
              </p>
              <h2 className="text-3xl font-medium tracking-[-0.02em] text-[var(--text-primary)]">
                Get in touch
              </h2>
              <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                Send a note about a software project, internship, or engineering collaboration
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-muted)] shrink-0">
                  <Mail size={16} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs text-[var(--text-muted)]">Email</p>
                  <div className="flex items-center justify-between gap-2 mt-0.5">
                    <a
                      href="mailto:krushnajawaleatwork@gmail.com"
                      className="text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent-text)] transition-colors duration-150 break-all"
                    >
                      krushnajawaleatwork@gmail.com
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-1 h-7 px-2 rounded-md bg-[var(--bg-card)] border border-[var(--border-hairline)] text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] shrink-0 transition-colors duration-150 cursor-pointer"
                      aria-label="Copy email address"
                    >
                      {copied ? (
                        <>
                          <Check size={13} strokeWidth={1.5} className="text-[var(--positive)]" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} strokeWidth={1.5} />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-[var(--bg-card)] border border-[var(--border-hairline)] flex items-center justify-center text-[var(--text-muted)] shrink-0">
                  <MapPin size={16} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-[var(--text-muted)]">Location</p>
                  <p className="text-sm font-medium text-[var(--text-primary)]">
                    Pune, Maharashtra, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 p-8 md:p-10">
            {submitted && (
              <div className="mb-5 px-3.5 py-2.5 rounded-lg bg-[var(--positive)]/10 border border-[var(--positive)]/30 text-[var(--positive)] text-sm flex items-center gap-2">
                <Check size={16} strokeWidth={1.5} aria-hidden="true" />
                <span>Opening your email client with the message</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="firstName"
                    className="block text-xs text-[var(--text-secondary)] mb-1.5"
                  >
                    First name
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    required
                    placeholder="First name"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="lastName"
                    className="block text-xs text-[var(--text-secondary)] mb-1.5"
                  >
                    Last name
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    required
                    placeholder="Last name"
                    className={inputClass}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs text-[var(--text-secondary)] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs text-[var(--text-secondary)] mb-1.5"
                  >
                    Phone (optional)
                  </label>
                  <input
                    id="phone"
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+91 98200 00000"
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs text-[var(--text-secondary)] mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  rows={4}
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  placeholder="Project scope, role, or question"
                  className="w-full bg-[var(--bg-page)] border border-[var(--border-hairline)] rounded-lg p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-y transition-colors duration-150"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-lg bg-[var(--btn-primary-bg)] text-[var(--btn-primary-text)] hover:bg-[var(--btn-primary-hover)] text-sm font-medium transition-colors duration-150 cursor-pointer active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Send message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
