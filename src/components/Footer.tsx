
import Link from "next/link";
import {
  ArrowUp,
  ArrowUpRight,
  Code2,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Blog", href: "#blog" },
  { label: "Contact", href: "#contact" },
];

const services = [
  "Web Development",
  "Frontend Development",
  "Backend Development",
  "Responsive Design",
];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.14.68-3.8-1.33-3.8-1.33-.5-1.3-1.26-1.65-1.26-1.65-1.03-.7.08-.69.08-.69 1.14.08 1.74 1.17 1.74 1.17 1.02 1.75 2.67 1.25 3.32.95.1-.74.4-1.25.72-1.54-2.5-.28-5.12-1.25-5.12-5.56 0-1.23.44-2.23 1.17-3.02-.12-.29-.5-1.43.11-2.98 0 0 .95-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.55.23 2.69.11 2.98.73.79 1.17 1.79 1.17 3.02 0 4.32-2.63 5.27-5.14 5.55.4.35.76 1.03.76 2.08v3.12c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M13.5 21v-8.2h2.76l.41-3.2H13.5V7.56c0-.93.26-1.56 1.59-1.56h1.7V3.14c-.3-.04-1.35-.14-2.57-.14-2.55 0-4.3 1.55-4.3 4.4v2.2H7.04v3.2h2.88V21h3.58Z" />
    </svg>
  );
}

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/hossain78657",
    icon: GithubIcon,
  },
  {
    name: "Facebook",
    href: "https://www.facebook.com/md.hosain.hamad.2025",
    icon: FacebookIcon,
  },
];

export default function Footer() {
  return (
    <footer
      className="relative overflow-hidden border-t px-5 pt-16 pb-7"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
        borderColor: "rgba(212,175,55,0.35)",
      }}
    >
      <div className="pointer-events-none absolute -top-32 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--gold)]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="#home"
              className="inline-flex items-center gap-2 text-3xl font-black tracking-tight"
            >
              H<span className="gold-text">.</span>AHMAD
            </Link>

            <div className="mt-5 flex items-center gap-2 text-sm">
              <span className="h-2 w-2 rounded-full bg-green-500" />
              Available for Opportunities
            </div>

            <p
              className="mt-5 max-w-xs text-sm leading-7"
              style={{ color: "var(--muted)" }}
            >
              I build modern, responsive and user-friendly web experiences
              with clean code and creative ideas.
            </p>

            <div className="mt-6 flex gap-3">
              {socialLinks.map(({ name, href, icon: Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={name}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 transition-all duration-300 hover:-translate-y-1 hover:border-[var(--gold)] hover:bg-[var(--gold)] hover:text-black"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Quick <span className="gold-text">Links</span>
            </h3>

            <ul className="space-y-4">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="group flex items-center gap-2 text-sm transition-colors hover:text-[var(--gold)]"
                    style={{ color: "var(--muted)" }}
                  >
                    <ArrowUpRight
                      size={14}
                      className="text-[var(--gold)] opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100"
                    />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              My <span className="gold-text">Services</span>
            </h3>

            <ul className="space-y-4">
              {services.map((service) => (
                <li
                  key={service}
                  className="text-sm transition-colors hover:text-[var(--gold)]"
                  style={{ color: "var(--muted)" }}
                >
                  {service}
                </li>
              ))}
            </ul>

            <div className="mt-7 flex items-center gap-2 text-sm">
              <Sparkles size={16} className="gold-text" />
              <span style={{ color: "var(--muted)" }}>
                Quality • Creativity • Performance
              </span>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="mb-6 text-lg font-bold">
              Get In <span className="gold-text">Touch</span>
            </h3>

            <div className="space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 shrink-0 gold-text" />
                <span style={{ color: "var(--muted)" }}>Bangladesh</span>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={18} className="mt-0.5 shrink-0 gold-text" />
                <Link
                  href="#contact"
                  className="transition-colors hover:text-[var(--gold)]"
                  style={{ color: "var(--muted)" }}
                >
                  Contact me through the form
                </Link>
              </div>

              <div className="flex items-start gap-3">
                <Code2 size={18} className="mt-0.5 shrink-0 gold-text" />
                <span style={{ color: "var(--muted)" }}>
                  Full Stack Developer
                </span>
              </div>
            </div>

            <Link
              href="#contact"
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-[var(--gold)] px-5 py-3 text-sm font-bold text-black transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-[var(--gold)]/20"
            >
              Let&apos;s Talk <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center justify-between gap-5 pt-7 text-center sm:flex-row">
          <p className="text-xs" style={{ color: "var(--muted)" }}>
           © 2026 Hossain Ahmad. All rights reserved.
          </p>

          <p
            className="flex items-center gap-2 text-xs"
            style={{ color: "var(--muted)" }}
          >
            <Code2 size={15} className="gold-text" />
            Designed & Developed by Hossain Ahmad
          </p>

          <Link
            href="#home"
            aria-label="Back to top"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--gold)]/40 transition-all duration-300 hover:-translate-y-1 hover:bg-[var(--gold)] hover:text-black"
          >
            <ArrowUp size={20} />
          </Link>
        </div>
      </div>
    </footer>
  );
}
