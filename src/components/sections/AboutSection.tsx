"use client";

import { motion } from "framer-motion";
import { siteConfig } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#07080b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="01"
          label="About & Philosophy"
          title={
            <span id="about-heading">
              Understanding how systems work,{" "}
              <span className="font-serif italic font-normal text-[#c8a97e]">
                not simply
              </span>{" "}
              making them work.
            </span>
          }
        />

        {/* Editorial Split Layout */}
        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Narrative */}
          <div className="lg:col-span-7">
            <div className="space-y-6 text-lg leading-[1.7] text-[#a1a1aa] sm:text-[1.22rem]">
              {siteConfig.aboutParagraphs.map((paragraph, idx) => (
                <motion.p
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    delay: idx * 0.1,
                    duration: 0.7,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={
                    idx === 2
                      ? "border-l border-[#c8a97e]/60 pl-5 font-display text-xl font-normal tracking-tight text-[#f4f4f5] sm:text-2xl"
                      : ""
                  }
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            {/* Quiet Fact Sheet */}
            <motion.dl
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-12 grid grid-cols-2 gap-x-8 gap-y-6 border-t border-white/[0.08] pt-8 sm:grid-cols-3"
            >
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#686c75]">
                  Primary Goal
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#f4f4f5]">
                  Software Development Engineering
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#686c75]">
                  Academic Track
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#f4f4f5]">
                  B.Tech AI &amp; Data Science
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#686c75]">
                  Graduation &amp; CGPA
                </dt>
                <dd className="mt-1.5 text-sm font-medium text-[#f4f4f5]">
                  {siteConfig.education.graduationYear} · {siteConfig.education.cgpa} / 10
                </dd>
              </div>
            </motion.dl>
          </div>

          {/* Right Engineering Principles Hairline List */}
          <div className="lg:col-span-5">
            <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#686c75]">
              Engineering Principles
            </p>
            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {siteConfig.principles.map((principle, idx) => (
                <motion.div
                  key={principle.index}
                  initial={{ opacity: 0, x: 16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    delay: idx * 0.08,
                    duration: 0.65,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group py-5 transition-colors"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-[11px] text-[#c8a97e]">
                      {principle.index}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-medium text-[#f4f4f5] transition-colors group-hover:text-[#c8a97e] sm:text-lg">
                        {principle.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
