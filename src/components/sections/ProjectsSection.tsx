"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Clock, Github, Info } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { projects, type ProjectData } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MeshFlowVisualizer } from "@/components/projects/MeshFlowVisualizer";
import { CropFlowVisualizer } from "@/components/projects/CropFlowVisualizer";

const PROJECT_VISUALS: Record<
  ProjectData["id"],
  { src: string; alt: string; eyebrow: string; caption: string }
> = {
  meshflow: {
    src: "/media/meshflow-topology.jpg",
    alt: "Distributed matte-black server cluster and interconnected optical compute nodes representing MeshFlow architecture",
    eyebrow: "Distributed Topology // Fault-Tolerant Mesh",
    caption: "Coordinator lease monitoring, Redis dispatch, and PostgreSQL state durability.",
  },
  cropflow: {
    src: "/media/cropflow-agritech.jpg",
    alt: "Harvested copper-gold onions stored inside dark matte-charcoal ventilated slats representing precision post-harvest storage for CropFlow",
    eyebrow: "Post-Harvest Intelligence // Climate & Storage",
    caption: "Open-Meteo weather telemetry paired with what-if spoilage and revenue modeling.",
  },
};

type CaseTab = "architecture" | "features" | "challenges";

function ProjectShowcase({ project }: { project: ProjectData }) {
  const [tab, setTab] = useState<CaseTab>("architecture");

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="border-t border-white/[0.08] pt-16 sm:pt-20"
    >
      {/* Project Header */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <div className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em]">
            <span style={{ color: project.accent }}>Project {project.index}</span>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
            <span className="text-[#a1a1aa]">{project.category}</span>
          </div>
          <h3 className="font-display text-4xl font-medium tracking-[-0.04em] text-[#f4f4f5] sm:text-6xl">
            {project.name}
          </h3>
          <p className="mt-2 font-serif text-xl italic text-[#d6dce5] sm:text-2xl">
            {project.subtitle}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1aa]">
            {project.summary}
          </p>
        </div>

        {/* Tech Stack + Actions */}
        <div className="flex flex-col items-start gap-5 lg:col-span-4 lg:items-end">
          <div className="flex flex-wrap gap-2 lg:justify-end">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-[#d6dce5]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4f4f5] transition-all hover:border-[#c8a97e]/60 hover:bg-[#c8a97e]/10"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
            </a>
            {project.liveDemoUrl ? (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#f4f4f5] px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#050507] transition-colors hover:bg-[#c8a97e]"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-dashed border-white/15 px-3.5 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#686c75]">
                <Clock className="h-3 w-3" aria-hidden="true" />
                Live Link Pending
              </span>
            )}
          </div>
          {project.githubPlaceholderNote ? (
            <p className="inline-flex items-start gap-1.5 font-mono text-[10px] leading-relaxed text-[#686c75] lg:text-right">
              <Info className="mt-0.5 h-3 w-3 shrink-0" aria-hidden="true" />
              <span>{project.githubPlaceholderNote}</span>
            </p>
          ) : null}
        </div>
      </div>

      {/* Editorial Visual Plate */}
      <div className="relative mt-10 overflow-hidden rounded-2xl border border-white/[0.09] bg-[#06070a]">
        <div className="relative aspect-[16/7] min-h-[210px] w-full sm:min-h-[260px] lg:aspect-[21/7]">
          <Image
            src={PROJECT_VISUALS[project.id].src}
            alt={PROJECT_VISUALS[project.id].alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 92vw, 1184px"
            className="object-cover object-center transition-transform duration-1000 hover:scale-[1.02]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507] via-[#050507]/30 to-[#050507]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#050507]/80 via-transparent to-[#050507]/45"
          />
          <div className="absolute inset-x-0 bottom-0 flex flex-col justify-between gap-2 p-5 sm:flex-row sm:items-end sm:p-7">
            <div>
              <p
                className="font-mono text-[10px] uppercase tracking-[0.22em]"
                style={{ color: project.accent }}
              >
                {PROJECT_VISUALS[project.id].eyebrow}
              </p>
              <p className="mt-1 max-w-xl text-xs text-[#d6dce5]/90 sm:text-sm">
                {PROJECT_VISUALS[project.id].caption}
              </p>
            </div>
            <span className="self-start rounded-full border border-white/15 bg-[#050507]/70 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#a1a1aa] backdrop-blur-sm sm:self-auto">
              Interactive Simulation Below ↓
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Environment */}
      <div className="mt-6">
        {project.id === "meshflow" ? (
          <MeshFlowVisualizer />
        ) : (
          <CropFlowVisualizer />
        )}
      </div>

      {/* Case Study Tabs */}
      <div className="mt-10 rounded-2xl border border-white/[0.08] bg-[#08090c]">
        <div
          role="tablist"
          aria-label={`${project.name} engineering details`}
          className="flex flex-wrap gap-1 border-b border-white/[0.08] px-4 py-3 sm:px-6"
        >
          {(
            [
              { id: "architecture", label: "Problem & Architecture" },
              { id: "features", label: "Implemented vs Planned" },
              { id: "challenges", label: "Engineering Challenges" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={tab === item.id}
              onClick={() => setTab(item.id)}
              className={`rounded-full px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] transition-all ${
                tab === item.id
                  ? "bg-white/[0.09] text-[#f4f4f5]"
                  : "text-[#686c75] hover:text-[#d6dce5]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="p-6 sm:p-8">
          {tab === "architecture" ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                    Problem Statement
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                    {project.problemStatement}
                  </p>
                </div>
                <div>
                  <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#c8a97e]">
                    Engineering Approach
                  </h4>
                  <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                    {project.engineeringApproach}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <h4 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#a1a1aa]">
                  System Pipeline
                </h4>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#a1a1aa]">
                  {project.architectureSummary}
                </p>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                  {project.architectureNodes.map((node, i) => (
                    <div
                      key={node.stage}
                      className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4"
                    >
                      <span
                        className="font-mono text-[10px]"
                        style={{ color: project.accent }}
                      >
                        0{i + 1}
                      </span>
                      <div className="mt-1.5 font-display text-sm font-medium text-[#f4f4f5]">
                        {node.stage}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#686c75]">
                        {node.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : null}

          {tab === "features" ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {project.features.map((feat) => (
                <div
                  key={feat.title}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-4"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-base font-medium text-[#f4f4f5]">
                      {feat.title}
                    </h4>
                    <span
                      className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] ${
                        feat.status === "implemented"
                          ? "border-[#7fa67a]/45 bg-[#7fa67a]/10 text-[#9bc196]"
                          : "border-[#c8a97e]/40 bg-[#c8a97e]/10 text-[#d8bd97]"
                      }`}
                    >
                      {feat.status === "implemented" ? (
                        <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                      ) : (
                        <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                      )}
                      {feat.status === "implemented" ? "Implemented" : "Planned"}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          ) : null}

          {tab === "challenges" ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {project.challenges.map((challenge, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.015] p-5"
                >
                  <span
                    className="font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: project.accent }}
                  >
                    Challenge 0{idx + 1}
                  </span>
                  <p className="mt-3 text-sm leading-relaxed text-[#d6dce5]">
                    {challenge}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#07080b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="03"
          label="Selected Engineering Work"
          title={
            <span id="projects-heading">
              Systems designed to{" "}
              <span className="font-serif italic font-normal text-[#c8a97e]">
                reason, recover
              </span>
              , and endure.
            </span>
          }
          description="Each project pairs an interactive system environment with transparent documentation separating implemented architecture from planned improvements — zero fabricated metrics."
        />

        <div className="mt-12 space-y-24 sm:space-y-28">
          {projects.map((project) => (
            <ProjectShowcase key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
