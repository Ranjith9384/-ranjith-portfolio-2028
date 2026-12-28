"use client";

import { motion } from "framer-motion";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "between";
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  align = "left",
  rightSlot,
}: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      className={
        align === "between"
          ? "flex flex-col gap-6 border-b border-white/[0.08] pb-10 lg:flex-row lg:items-end lg:justify-between"
          : "border-b border-white/[0.08] pb-10"
      }
    >
      <div className="max-w-3xl">
        <div className="mb-5 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a1a1aa]">
          <span className="text-[#c8a97e]">{index}</span>
          <span className="h-px w-8 bg-white/15" aria-hidden="true" />
          <span>{label}</span>
        </div>
        <h2 className="font-display text-3xl font-medium tracking-[-0.035em] text-[#f4f4f5] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.04]">
          {title}
        </h2>
        {description ? (
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a1a1aa] sm:text-lg">
            {description}
          </p>
        ) : null}
      </div>
      {rightSlot ? <div className="shrink-0">{rightSlot}</div> : null}
    </motion.div>
  );
}
