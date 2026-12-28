"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Code2 } from "lucide-react";
import { dsaConfig, dsaTopics } from "@/data/dsa";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { AlgorithmVisualizer } from "@/components/dsa/AlgorithmVisualizer";

export function DsaSection() {
  return (
    <section
      id="algorithms"
      aria-labelledby="algorithms-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="04"
          label="Data Structures & Algorithms"
          title={
            <span id="algorithms-heading">
              Deliberate practice in{" "}
              <span className="font-serif italic font-normal text-[#d6dce5]">
                algorithmic thinking
              </span>
              .
            </span>
          }
          description="Building repeatable intuition around invariants, complexity trade-offs, and core patterns in Java — without inventing competitive rankings or synthetic streaks."
          align="between"
          rightSlot={
            <div className="flex flex-col items-start gap-1.5 rounded-2xl border border-white/[0.08] bg-[#0a0b0f] px-5 py-4 lg:items-end">
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                <Code2 className="h-3.5 w-3.5 text-[#c8a97e]" aria-hidden="true" />
                <span>LeetCode Tracker · {dsaConfig.primaryLanguage}</span>
              </div>
              <div className="font-display text-2xl font-medium text-[#f4f4f5]">
                {dsaConfig.solvedCount !== null
                  ? `${dsaConfig.solvedCount} Solved`
                  : "Progress Slot Ready"}
              </div>
              {dsaConfig.leetcodeProfileUrl ? (
                <a
                  href={dsaConfig.leetcodeProfileUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#c8a97e] hover:underline"
                >
                  Open Profile <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ) : (
                <span className="font-mono text-[10px] text-[#686c75]">
                  {dsaConfig.lastUpdatedLabel}
                </span>
              )}
            </div>
          }
        />

        {/* Interactive Pattern Visualizer */}
        <div className="mt-12">
          <AlgorithmVisualizer />
        </div>

        {/* Pattern Grid */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {dsaTopics.map((topic, idx) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.04, duration: 0.55 }}
              className="flex flex-col justify-between bg-[#07080b] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-mono text-[9px] uppercase tracking-[0.18em] ${
                      topic.status === "Active Focus"
                        ? "text-[#c8a97e]"
                        : "text-[#686c75]"
                    }`}
                  >
                    {topic.status}
                  </span>
                  <span className="font-mono text-[9px] text-[#525660]">
                    0{idx + 1}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-medium text-[#f4f4f5]">
                  {topic.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#a1a1aa]">
                  {topic.summary}
                </p>
              </div>
              <div className="mt-5 border-t border-white/[0.06] pt-3 font-mono text-[10px] text-[#686c75]">
                {topic.complexityNote}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
