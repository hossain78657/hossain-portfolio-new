
import Link from "next/link";
import { ArrowUp, Code2 } from "lucide-react";

export default function Footer() {
  return (
    <footer
      className="border-t px-5 py-10"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
        borderColor: "var(--gold)",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link href="#home" className="flex items-center gap-2 text-2xl font-bold">
            H<span className="gold-text">.</span>AHMAD
          </Link>

          <p
            className="text-center text-sm"
            style={{ color: "var(--muted)" }}
          >
            © 2026 Hossain Ahmad. All rights reserved.
          </p>

          <Link
            href="#home"
            aria-label="Back to top"
            className="flex items-center gap-2 rounded-full border border-[var(--gold)]/40 p-3 transition hover:bg-[var(--gold)] hover:text-black"
          >
            <ArrowUp size={20} />
          </Link>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm">
          <Code2 size={17} className="gold-text" />
          <span style={{ color: "var(--muted)" }}>
            Designed & Developed by Hossain Ahmad
          </span>
        </div>
      </div>
    </footer>
  );
}

