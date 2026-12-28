"use client";

import { motion } from "framer-motion";
import Image from "next/image";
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

        {/* Editorial Portrait + Narrative Split */}
        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Portrait Aperture */}
          <motion.div
            initial={{ opacity: 0, y: 22, scale: 0.96 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center lg:col-span-5"
          >
            {/* Corner engineering coordinates frame */}
            <div className="relative flex w-full max-w-[360px] flex-col items-center px-3 py-4 sm:max-w-[392px]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-5 w-5 border-l border-t border-[#c8a97e]/45"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-5 w-5 border-r border-t border-white/15"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b border-l border-white/15"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b border-r border-[#c8a97e]/45"
              />

              <div className="mb-3 flex w-full items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.2em] text-[#686c75]">
                <span>Profile // 01</span>
                <span className="text-[#a1a1aa]">11.0168° N · 76.9558° E</span>
              </div>

              <div className="group relative flex w-full max-w-[310px] items-center justify-center sm:max-w-[336px]">
                {/* Subtle atmospheric rim glow */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-tr from-[#5b8def]/[0.14] via-transparent to-[#c8a97e]/[0.18] blur-2xl transition-opacity duration-700 group-hover:opacity-100"
                />

                {/* Outer architectural dashed ring */}
                <svg
                  viewBox="0 0 400 400"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="192"
                    fill="none"
                    stroke="rgba(255,255,255,0.09)"
                    strokeWidth="1"
                    strokeDasharray="3 10"
                    className="animate-orbit-slow origin-center"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="176"
                    fill="none"
                    stroke="rgba(200,169,126,0.28)"
                    strokeWidth="0.9"
                  />
                  {/* Cardinal precision ticks */}
                  <line x1="200" y1="6" x2="200" y2="20" stroke="#c8a97e" strokeOpacity="0.7" strokeWidth="1" />
                  <line x1="200" y1="380" x2="200" y2="394" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="6" y1="200" x2="20" y2="200" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <line x1="380" y1="200" x2="394" y2="200" stroke="#c8a97e" strokeOpacity="0.7" strokeWidth="1" />
                </svg>

                {/* Circular Image Frame preserving exact 1:1 original proportions */}
                <div className="relative m-[11.5%] aspect-square w-[77%] overflow-hidden rounded-full border border-white/[0.14] bg-[#0a0b0f] shadow-[0_24px_80px_-24px_rgba(0,0,0,0.95)] ring-1 ring-inset ring-white/[0.08]">
                  <Image
                    src="/media/ranjith-profile.jpeg"
                    alt="Ranjith Krishnamoorthi — Aspiring Software Development Engineer"
                    width={1254}
                    height={1254}
                    sizes="(max-width: 640px) 238px, (max-width: 1024px) 260px, 260px"
                    className="h-full w-full scale-[1.02] rounded-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-t from-[#050507]/35 via-transparent to-transparent"
                  />
                </div>
              </div>

              {/* Quiet specimen caption */}
              <div className="mt-4 flex flex-col items-center gap-1.5 text-center">
                <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-[#d6dce5]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#c8a97e]" aria-hidden="true" />
                  <span>{siteConfig.name}</span>
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
                  {siteConfig.role} · Class of {siteConfig.education.graduationYear}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Narrative & Fact Sheet */}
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
        </div>

        {/* Engineering Principles Hairline Strip */}
        <div className="mt-16 border-t border-white/[0.08] pt-10">
          <p className="mb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#686c75]">
            Engineering Principles
          </p>
          <div className="grid grid-cols-1 gap-x-10 gap-y-2 divide-y divide-white/[0.08] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
            {siteConfig.principles.map((principle, idx) => (
              <motion.div
                key={principle.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{
                  delay: idx * 0.08,
                  duration: 0.65,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group py-5 sm:border-t sm:border-white/[0.08] sm:py-6"
              >
                <span className="font-mono text-[11px] text-[#c8a97e]">
                  {principle.index}
                </span>
                <h3 className="mt-2.5 font-display text-base font-medium text-[#f4f4f5] transition-colors group-hover:text-[#c8a97e] sm:text-lg">
                  {principle.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1a1aa]">
                  {principle.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
