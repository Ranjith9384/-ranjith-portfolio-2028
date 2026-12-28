"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDownRight, Download } from "lucide-react";
import { useRef } from "react";
import { siteConfig } from "@/data/profile";
import { HeroSceneLoader } from "@/components/three/HeroSceneLoader";

const lineVariants = {
  hidden: { opacity: 0, y: 38 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.08 + i * 0.1,
      duration: 0.85,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const sceneOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, 48]);

  return (
    <section
      id="top"
      ref={sectionRef}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-20"
    >
      {/* Subtle layered architectural lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 architectural-grid [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-8%] h-[560px] w-[560px] rounded-full bg-[#5b8def]/[0.07] blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[420px] w-[420px] rounded-full bg-[#c8a97e]/[0.06] blur-[120px]"
      />

      {/* Interactive 3D Centerpiece positioned architecturally */}
      <motion.div
        style={{ y: sceneY, opacity: sceneOpacity }}
        className="pointer-events-auto absolute inset-0 z-0 flex items-center justify-center lg:left-[26%] lg:right-[-8%]"
      >
        <div className="h-[58vh] w-full max-w-[820px] opacity-60 sm:h-[68vh] sm:opacity-75 lg:h-[88vh] lg:opacity-100">
          <HeroSceneLoader />
        </div>
      </motion.div>

      {/* Subtle readability gradient on left side for desktop typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#050507] via-[#050507]/75 to-transparent lg:via-[#050507]/50"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#050507] to-transparent"
      />

      {/* Foreground Editorial Typography */}
      <motion.div
        style={{ y: textY }}
        className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-between px-5 py-12 sm:px-8 lg:px-12"
      >
        <div className="max-w-4xl">
          {/* Index Eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="mb-7 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a1a1aa]"
          >
            <span className="inline-flex h-1.5 w-1.5 rounded-full bg-[#c8a97e]" />
            <span>{siteConfig.heroTitle}</span>
            <span className="hidden h-px w-8 bg-white/20 sm:inline-block" aria-hidden="true" />
            <span className="hidden text-[#686c75] sm:inline">
              B.Tech AI &amp; DS · Class of 2028
            </span>
          </motion.div>

          {/* Monumental Name Display */}
          <h1 className="font-display font-medium uppercase leading-[0.94] tracking-[-0.045em] text-[#f4f4f5]">
            <span className="block overflow-hidden">
              <motion.span
                custom={0}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="block text-[clamp(3.15rem,9.2vw,8.2rem)]"
              >
                {siteConfig.firstName}
              </motion.span>
            </span>
            <span className="block overflow-hidden">
              <motion.span
                custom={1}
                variants={lineVariants}
                initial="hidden"
                animate="visible"
                className="block bg-gradient-to-r from-[#f4f4f5] via-[#d6dce5] to-[#c8a97e]/85 bg-clip-text text-[clamp(2.25rem,6.9vw,6.2rem)] text-transparent"
              >
                {siteConfig.lastName}
              </motion.span>
            </span>
          </h1>

          {/* Tagline */}
          <motion.div
            custom={2}
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            className="mt-8 max-w-xl space-y-1 text-base leading-relaxed text-[#a1a1aa] sm:text-xl"
          >
            <p className="text-[#d6dce5]">
              Building{" "}
              <span className="font-serif text-[1.22em] italic text-[#c8a97e]">
                intelligent
              </span>{" "}
              systems.
            </p>
            <p>Solving complex problems.</p>
            <p>Engineering what comes next.</p>
          </motion.div>

          {/* Primary CTAs */}
          <motion.div
            custom={3}
            variants={lineVariants}
            initial="hidden"
            animate="visible"
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f4f5] px-7 py-3.5 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#050507] transition-all duration-300 hover:bg-[#c8a97e]"
            >
              <span>Explore My Work</span>
              <ArrowDownRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                aria-hidden="true"
              />
            </a>

            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-[#090a0d]/70 px-7 py-3.5 font-mono text-[11px] uppercase tracking-[0.18em] text-[#f4f4f5] backdrop-blur-md transition-all duration-300 hover:border-[#c8a97e]/70 hover:bg-[#c8a97e]/10"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </motion.div>
        </div>

        {/* Bottom Metadata Rail + Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75, duration: 0.8 }}
          className="mt-16 flex flex-col justify-between gap-6 border-t border-white/[0.08] pt-6 sm:mt-20 sm:flex-row sm:items-center"
        >
          <div className="flex flex-wrap items-center gap-x-8 gap-y-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
            <span>
              <span className="text-[#a1a1aa]">Institution</span> · V.S.B. CETC
            </span>
            <span>
              <span className="text-[#a1a1aa]">CGPA</span> · {siteConfig.education.cgpa}
            </span>
            <span>
              <span className="text-[#a1a1aa]">Location</span> · Coimbatore, India
            </span>
          </div>

          <a
            href="#about"
            className="group inline-flex items-center gap-3 self-start font-mono text-[10px] uppercase tracking-[0.22em] text-[#a1a1aa] transition-colors hover:text-[#f4f4f5] sm:self-auto"
          >
            <span>Scroll to Explore</span>
            <span className="relative flex h-8 w-5 justify-center rounded-full border border-white/20 p-1">
              <motion.span
                aria-hidden="true"
                animate={{ y: [0, 10, 0], opacity: [1, 0.25, 1] }}
                transition={{
                  repeat: Infinity,
                  duration: 2.1,
                  ease: "easeInOut",
                }}
                className="h-1.5 w-1 rounded-full bg-[#c8a97e]"
              />
            </span>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
