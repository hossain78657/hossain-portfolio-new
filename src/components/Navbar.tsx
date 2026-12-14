
"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Sun, Moon, Palette } from "lucide-react";

const links = [
  ["Home", "#home"],
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Services", "#services"],
  ["Projects", "#projects"],
  ["Blog", "#blog"],
  ["Contact", "#contact"],
];

const themes = [
  { name: "Gold", color: "#D4AF37" },
  { name: "Blue", color: "#3B82F6" },
  { name: "Purple", color: "#A855F7" },
  { name: "Green", color: "#10B981" },
  { name: "Rose", color: "#F43F5E" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [dark, setDark] = useState(true);

  function changeTheme(color: string) {
    document.documentElement.style.setProperty("--gold", color);
    localStorage.setItem("portfolio-theme", color);
    setPaletteOpen(false);
  }

  function toggleMode() {
    const nextDark = !dark;

    setDark(nextDark);
    document.documentElement.classList.toggle("light", !nextDark);

    localStorage.setItem(
      "portfolio-mode",
      nextDark ? "dark" : "light"
    );
  }

  return (
    <nav
      className="fixed top-0 z-50 w-full border-b backdrop-blur-xl"
      style={{
        background: "var(--background)",
        borderColor: "var(--gold)",
        color: "var(--foreground)",
      }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <Link href="#home" className="text-2xl font-bold">
          H<span className="gold-text">.</span>AHMAD
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          {links.map(([name, href]) => (
            <Link
              key={name}
              href={href}
              className="text-sm transition hover:text-[var(--gold)]"
              style={{ color: "var(--muted)" }}
            >
              {name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setPaletteOpen(!paletteOpen)}
              className="rounded-full border border-[var(--gold)] p-2"
              aria-label="Choose color theme"
            >
              <Palette size={19} />
            </button>

            {paletteOpen && (
              <div
                className="absolute right-0 top-12 w-40 rounded-xl border p-3 shadow-xl"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--gold)",
                }}
              >
                {themes.map((theme) => (
                  <button
                    key={theme.name}
                    onClick={() => changeTheme(theme.color)}
                    className="flex w-full items-center gap-3 rounded-lg p-2 text-sm hover:bg-white/10"
                  >
                    <span
                      className="h-4 w-4 rounded-full"
                      style={{ background: theme.color }}
                    />
                    {theme.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={toggleMode}
            className="rounded-full border border-[var(--gold)] p-2"
            aria-label="Toggle dark and light mode"
          >
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden"
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div
          className="flex flex-col gap-5 border-t px-6 py-6 lg:hidden"
          style={{
            background: "var(--background)",
            borderColor: "var(--gold)",
          }}
        >
          {links.map(([name, href]) => (
            <Link
              key={name}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="transition hover:text-[var(--gold)]"
            >
              {name}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
