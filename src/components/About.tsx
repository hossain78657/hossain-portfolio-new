
"use client";

import { motion } from "framer-motion";
import { Code2, GraduationCap, MapPin, Rocket } from "lucide-react";

const details = [
  {
    icon: Code2,
    title: "Development",
    description: "Building modern and responsive web applications.",
  },
  {
    icon: GraduationCap,
    title: "Learning",
    description: "Continuously learning new technologies and skills.",
  },
  {
    icon: MapPin,
    title: "Location",
    description: "Cumilla, Bangladesh.",
  },
  {
    icon: Rocket,
    title: "My Goal",
    description: "Creating useful digital experiences for everyone.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-padding"
      style={{ background: "var(--surface)", color: "var(--foreground)" }}
    >
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <p className="gold-text mb-3 font-semibold uppercase tracking-[4px]">
            Get To Know Me
          </p>
          <h2 className="text-4xl font-bold md:text-5xl">
            About <span className="gold-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="mb-6 text-2xl font-bold md:text-3xl">
              Passionate About Building
              <span className="gold-text"> Digital Experiences.</span>
            </h3>

            <p className="mb-5 leading-8" style={{ color: "var(--muted)" }}>
              I&apos;m Hossain Ahmad, a Full Stack Developer from Cumilla,
              Bangladesh. I enjoy creating modern websites and web
              applications with clean design and useful features.
            </p>

            <p className="leading-8" style={{ color: "var(--muted)" }}>
              My technology stack includes HTML, CSS, JavaScript,
              TypeScript, React, Next.js, Tailwind CSS and Supabase.
              I believe in continuous learning, creative thinking
              and building meaningful digital products.
            </p>

            <div className="mt-8">
              <a
                href="#contact"
                className="gold-button inline-flex rounded-full px-7 py-3 font-semibold"
              >
                Let&apos;s Work Together
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {details.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="glass-card p-6"
                >
                  <Icon className="gold-text mb-5" size={30} />
                  <h4 className="mb-3 text-lg font-bold">{item.title}</h4>
                  <p className="text-sm leading-7" style={{ color: "var(--muted)" }}>
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
