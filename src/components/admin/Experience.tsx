
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { BriefcaseBusiness, CalendarDays } from "lucide-react";

type ExperienceItem = {
  id: string;
  company: string;
  job_title: string;
  employment_type: string;
  start_date: string | null;
  end_date: string | null;
  is_current: boolean;
  description: string | null;
};

export default function Experience() {
  const [experiences, setExperiences] = useState<ExperienceItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    async function loadExperiences() {
      const { data, error } = await supabase
        .from("experiences")
        .select("*")
        .order("start_date", { ascending: false });

      if (cancelled) return;

      if (!error) {
        setExperiences(data ?? []);
      }

      setLoading(false);
    }

    loadExperiences();

    return () => {
      cancelled = true;
    };
  }, []);

  function formatDate(date: string | null) {
    if (!date) return "Present";

    return new Date(date + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
  }

  return (
    <section id="experience" className="relative overflow-hidden bg-[#080808] px-5 py-24 text-white md:px-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-14 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
            My Journey
          </p>

          <h2 className="text-4xl font-bold md:text-5xl">
            Work <span className="text-[#D4AF37]">Experience</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-gray-400">
            My professional journey, experiences and continuous growth.
          </p>
        </div>

        {loading ? (
          <p className="py-12 text-center text-gray-400">
            Loading experiences...
          </p>
        ) : experiences.length === 0 ? (
          <p className="py-12 text-center text-gray-500">
            Experience information will be available soon.
          </p>
        ) : (
          <div className="mx-auto max-w-3xl space-y-6">
            {experiences.map((item) => (
              <article
                key={item.id}
                className="group relative rounded-2xl border border-white/10 bg-[#111] p-6 transition duration-300 hover:border-[#D4AF37]/50 md:p-8"
              >
                <div className="flex flex-col gap-5 sm:flex-row">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#D4AF37]">
                    <BriefcaseBusiness size={23} />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-xl font-bold transition group-hover:text-[#D4AF37]">
                        {item.job_title}
                      </h3>

                      {item.is_current && (
                        <span className="rounded-full border border-green-500/30 bg-green-500/10 px-3 py-1 text-xs text-green-400">
                          Current
                        </span>
                      )}
                    </div>

                    <p className="mt-2 font-medium text-[#D4AF37]">
                      {item.company}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-400">
                      <span>{item.employment_type}</span>

                      <span className="flex items-center gap-2">
                        <CalendarDays size={15} />
                        {formatDate(item.start_date)}
                        {" – "}
                        {item.is_current ? "Present" : formatDate(item.end_date)}
                      </span>
                    </div>

                    {item.description && (
                      <p className="mt-5 whitespace-pre-line text-sm leading-7 text-gray-400">
                        {item.description}
                      </p>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
