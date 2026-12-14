
"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Download, Code2 } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-5 pb-16 pt-32"
      style={{
        background: "var(--background)",
        color: "var(--foreground)",
      }}
    >
      <div className="pointer-events-none absolute left-[-100px] top-40 h-72 w-72 rounded-full bg-[var(--gold)]/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-10 right-0 h-80 w-80 rounded-full bg-[var(--gold)]/10 blur-[130px]" />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/30 px-4 py-2 text-sm">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--gold)]" />
            Available for Opportunities
          </div>

          <p className="mb-4 text-lg text-[var(--muted)]">
            Hello, I&apos;m
          </p>

          <h1 className="text-5xl font-bold leading-tight md:text-7xl">
            Hossain
            <br />
            <span className="gold-text">Ahmad.</span>
          </h1>

          <h2 className="mt-6 text-xl font-semibold md:text-2xl">
            Full Stack Developer
          </h2>

          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
            I build modern, responsive and user-friendly web applications
            using React, Next.js, TypeScript, Tailwind CSS and Supabase.
            I love turning creative ideas into powerful digital experiences.
          </p>

          {/* Action Buttons */}
          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="gold-button inline-flex items-center gap-2 rounded-full px-7 py-4 font-semibold"
            >
              View My Work
              <ArrowUpRight size={19} />
            </a>

            <a
              href="/resume/cv.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)] px-7 py-4 font-semibold transition hover:bg-[var(--gold)] hover:text-black"
            >
              Download CV
              <Download size={18} />
            </a>
          </div>

          {/* Social Media Icons */}
          <div className="mt-8 flex items-center gap-4">
            <a
              href="https://www.facebook.com/md.hosain.hamad.2025"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="rounded-full border border-[var(--gold)]/40 p-3 transition hover:bg-[var(--gold)] hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.5 1.6-1.5h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V10H7.3v3h2.8v8h3.4z" />
              </svg>
            </a>

            <a
              href="https://github.com/hossain78657"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="rounded-full border border-[var(--gold)]/40 p-3 transition hover:bg-[var(--gold)] hover:text-black"
            >
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor">
                <path d="M12 .9a11.1 11.1 0 0 0-3.5 21.6c.6.1.8-.3.8-.6v-2.1c-3.1.7-3.8-1.3-3.8-1.3-.5-1.3-1.2-1.6-1.2-1.6-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 1.7 2.5 1.2 3.2.9.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.3-5.1-5.5 0-1.2.4-2.1 1.1-2.9-.1-.3-.5-1.4.1-2.9 0 0 .9-.3 3 1.1a10.5 10.5 0 0 1 5.5 0c2.1-1.4 3-1.1 3-1.1.6 1.5.2 2.6.1 2.9.7.8 1.1 1.7 1.1 2.9 0 4.2-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.1 11.1 0 0 0 12 .9z" />
              </svg>
            </a>
          </div>

          <div className="mt-8 flex items-center gap-4">
            <Code2 className="gold-text" size={25} />
            <span className="text-sm text-[var(--muted)]">
              Frontend | Backend | Database | Problem Solver
            </span>
          </div>
        </motion.div>

        {/* Right Profile Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div className="absolute inset-0 scale-90 rounded-full bg-[var(--gold)]/15 blur-3xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[35px] border-2 border-[var(--gold)]/50 bg-[var(--surface)] shadow-2xl shadow-[var(--gold)]/10">
            <Image
              src="/images/profile.png"
              alt="Hossain Ahmad - Full Stack Developer"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 90vw, 450px"
            />
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-[var(--gold)]/30 bg-[var(--surface)] px-6 py-4 shadow-xl">
            <p className="text-xl font-bold gold-text">
              Full Stack Developer
            </p>
            <p className="text-sm text-[var(--muted)]">
              Frontend & Backend Development
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
