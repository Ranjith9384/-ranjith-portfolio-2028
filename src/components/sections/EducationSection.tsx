"use client";

import { motion } from "framer-motion";
import { GraduationCap, MapPin } from "lucide-react";
import Image from "next/image";
import { educationTimeline } from "@/data/achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function EducationSection() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="06"
          label="Academic Timeline"
          title={
            <span id="education-heading">
              Formal foundation,{" "}
              <span className="font-serif italic font-normal text-[#d6dce5]">
                self-driven
              </span>{" "}
              depth.
            </span>
          }
        />

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Vertical Academic Timeline */}
          <div className="relative pl-6 sm:pl-10 lg:col-span-8">
            {/* Vertical hairline timeline spine */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-px bg-gradient-to-b from-[#c8a97e]/70 via-white/15 to-transparent sm:left-3"
            />

            <div className="space-y-12">
              {educationTimeline.map((item, idx) => (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ delay: idx * 0.1, duration: 0.7 }}
                  className="relative"
                >
                  {/* Node marker */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] top-2 h-3 w-3 rounded-full border sm:-left-[34px] ${
                      item.current
                        ? "border-[#c8a97e] bg-[#c8a97e] shadow-[0_0_16px_rgba(200,169,126,0.45)]"
                        : "border-white/30 bg-[#090a0d]"
                    }`}
                  />

                  <div className="rounded-2xl border border-white/[0.08] bg-[#090a0e] p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                      <div>
                        <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                          <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{item.period}</span>
                        </div>
                        <h3 className="mt-3 font-display text-2xl font-medium tracking-tight text-[#f4f4f5] sm:text-3xl">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-base text-[#d6dce5]">
                          {item.institution}
                        </p>
                        <p className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#686c75]">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          {item.location}
                        </p>
                      </div>

                      {item.metricValue ? (
                        <div className="shrink-0 rounded-xl border border-[#c8a97e]/35 bg-[#c8a97e]/[0.08] px-5 py-3 text-left sm:text-right">
                          <div className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#c8a97e]">
                            {item.metricLabel}
                          </div>
                          <div className="mt-0.5 font-display text-3xl font-medium text-[#f4f4f5]">
                            {item.metricValue}
                          </div>
                        </div>
                      ) : null}
                    </div>

                    <ul className="mt-6 space-y-2.5 border-t border-white/[0.07] pt-5">
                      {item.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-3 text-sm leading-relaxed text-[#a1a1aa]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#c8a97e]"
                          />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>

          {/* Abstract Engineering Study Visual Plate */}
          <motion.aside
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08090c] lg:col-span-4 lg:sticky lg:top-24"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden">
              <Image
                src="/media/education-abstract.jpg"
                alt="Precision brass icosahedron and matte titanium calipers on obsidian slate representing engineering foundations"
                fill
                sizes="(max-width: 1024px) 100vw, 33vw"
                className="object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/25 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-[#c8a97e]">
                  Core Study Pillars
                </p>
                <p className="mt-1.5 font-display text-lg font-medium text-[#f4f4f5]">
                  Theory paired with systems implementation.
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {["DSA", "OOP", "OS", "DBMS", "Networks", "ML"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-[#050507]/70 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-[#d6dce5] backdrop-blur-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
