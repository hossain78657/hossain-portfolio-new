
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Code2,
  GraduationCap,
  MapPin,
  Rocket,
} from "lucide-react";
import { supabase } from "@/lib/supabase";

const iconMap = {
  Code2,
  GraduationCap,
  MapPin,
  Rocket,
};

type AboutDetail = {
  title: string;
  description: string;
  icon: keyof typeof iconMap;
};

type AboutData = {
  eyebrow: string;
  title: string;
  subtitle: string;
  paragraph_one: string;
  paragraph_two: string;
  button_text: string;
  button_link: string;
  details: AboutDetail[];
};

const defaultData: AboutData = {
  eyebrow: "Get To Know Me",
  title: "About Me",
  subtitle: "Passionate About Building Digital Experiences.",
  paragraph_one:
    "I'm Hossain Ahmad, a Full Stack Developer from Cumilla, Bangladesh. I enjoy creating modern websites and web applications with clean design and useful features.",
  paragraph_two:
    "My technology stack includes HTML, CSS, JavaScript, TypeScript, React, Next.js, Tailwind CSS and Supabase. I believe in continuous learning, creative thinking and building meaningful digital products.",
  button_text: "Let's Work Together",
  button_link: "#contact",
  details: [
    {
      title: "Development",
      description: "Building modern and responsive web applications.",
      icon: "Code2",
    },
    {
      title: "Learning",
      description: "Continuously learning new technologies and skills.",
      icon: "GraduationCap",
    },
    {
      title: "Location",
      description: "Cumilla, Bangladesh.",
      icon: "MapPin",
    },
    {
      title: "My Goal",
      description: "Creating useful digital experiences for everyone.",
      icon: "Rocket",
    },
  ],
};

export default function About() {
  const [about, setAbout] = useState<AboutData>(defaultData);

  useEffect(() => {
    async function loadAbout() {
      const { data, error } = await supabase
        .from("about_content")
        .select("*")
        .eq("id", 1)
        .maybeSingle();

      if (error) {
        console.error("About loading error:", error.message);
        return;
      }

      if (data) {
        setAbout({
          ...defaultData,
          ...data,
          details: Array.isArray(data.details)
            ? data.details
            : defaultData.details,
        });
      }
    }

    loadAbout();
  }, []);

  return (
    <section
      id="about"
      className="section-padding"
      style={{
        background: "var(--surface)",
        color: "var(--foreground)",
      }}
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
            {about.eyebrow}
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            {about.title}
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
              {about.subtitle}
            </h3>

            <p
              className="mb-5 leading-8"
              style={{ color: "var(--muted)" }}
            >
              {about.paragraph_one}
            </p>

            <p
              className="leading-8"
              style={{ color: "var(--muted)" }}
            >
              {about.paragraph_two}
            </p>

            <div className="mt-8">
              <a
                href={about.button_link}
                className="gold-button inline-flex rounded-full px-7 py-3 font-semibold"
              >
                {about.button_text}
              </a>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            {about.details.map((item, index) => {
              const Icon = iconMap[item.icon] || Code2;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="glass-card p-6"
                >
                  <Icon className="gold-text mb-5" size={30} />

                  <h4 className="mb-3 text-lg font-bold">
                    {item.title}
                  </h4>

                  <p
                    className="text-sm leading-7"
                    style={{ color: "var(--muted)" }}
                  >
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
