"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Layers, Network } from "lucide-react";
import { useMemo, useState } from "react";
import {
  skillDomains,
  skillNodes,
  type SkillDomainId,
  type SkillNode,
} from "@/data/skills";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function SkillsSection() {
  const [activeDomain, setActiveDomain] = useState<SkillDomainId | "all">("all");
  const [selectedId, setSelectedId] = useState<string>("distributed");

  const nodeMap = useMemo(() => {
    const map = new Map<string, SkillNode>();
    skillNodes.forEach((n) => map.set(n.id, n));
    return map;
  }, []);

  const selectedNode = nodeMap.get(selectedId) ?? skillNodes[0];
  const selectedDomain = skillDomains.find((d) => d.id === selectedNode.domain)!;

  const edges = useMemo(() => {
    const list: { from: SkillNode; to: SkillNode; key: string }[] = [];
    const seen = new Set<string>();
    skillNodes.forEach((a) => {
      a.connections.forEach((bId) => {
        const b = nodeMap.get(bId);
        if (!b) return;
        const pair = [a.id, b.id].sort().join("--");
        if (seen.has(pair)) return;
        seen.add(pair);
        list.push({ from: a, to: b, key: pair });
      });
    });
    return list;
  }, [nodeMap]);

  const isHighlightedNode = (node: SkillNode) => {
    if (node.id === selectedNode.id) return true;
    if (selectedNode.connections.includes(node.id)) return true;
    if (activeDomain !== "all" && node.domain === activeDomain) return true;
    return false;
  };

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#050507] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="02"
          label="Technical Topology"
          title={
            <span id="skills-heading">
              Foundations connected{" "}
              <span className="font-serif italic font-normal text-[#d6dce5]">
                across layers
              </span>
              .
            </span>
          }
          description="An interactive map of the languages, core computer science concepts, backend technologies, and AI fundamentals I am actively building depth in — no arbitrary percentage bars."
          align="between"
          rightSlot={
            <div
              role="tablist"
              aria-label="Filter technical domains"
              className="flex flex-wrap gap-2"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeDomain === "all"}
                onClick={() => setActiveDomain("all")}
                className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all ${
                  activeDomain === "all"
                    ? "border-[#c8a97e]/70 bg-[#c8a97e]/15 text-[#f4f4f5]"
                    : "border-white/10 text-[#a1a1aa] hover:border-white/25 hover:text-[#f4f4f5]"
                }`}
              >
                All Domains
              </button>
              {skillDomains.map((domain) => (
                <button
                  key={domain.id}
                  type="button"
                  role="tab"
                  aria-selected={activeDomain === domain.id}
                  onClick={() => {
                    setActiveDomain(domain.id);
                    const first = skillNodes.find((n) => n.domain === domain.id);
                    if (first) setSelectedId(first.id);
                  }}
                  className={`rounded-full border px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] transition-all ${
                    activeDomain === domain.id
                      ? "border-white/40 bg-white/[0.08] text-[#f4f4f5]"
                      : "border-white/10 text-[#a1a1aa] hover:border-white/25 hover:text-[#f4f4f5]"
                  }`}
                >
                  {domain.title}
                </button>
              ))}
            </div>
          }
        />

        {/* Interactive Graph Canvas + Node Inspector */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop / Tablet Interactive SVG Topology */}
          <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-[#08090c] lg:col-span-8">
            <div className="flex items-center justify-between border-b border-white/[0.06] px-5 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
              <span>Interactive Systems Graph · Click Any Node</span>
              <span className="hidden sm:inline">18 Concepts · 4 Domains</span>
            </div>

            <div className="hidden sm:block">
              <svg
                viewBox="0 0 1000 540"
                className="h-auto w-full select-none"
                role="img"
                aria-label="Interactive graph connecting programming languages, core computer science, software engineering, and artificial intelligence topics"
              >
                {/* Column domain guide labels */}
                {[
                  { label: "01 PROGRAMMING", x: 165, color: "#c8a97e" },
                  { label: "02 CORE CS", x: 376, color: "#d6dce5" },
                  { label: "03 ENGINEERING", x: 660, color: "#5b8def" },
                  { label: "04 AI / ML", x: 880, color: "#7fa67a" },
                ].map((col) => (
                  <g key={col.label}>
                    <line
                      x1={col.x}
                      y1={42}
                      x2={col.x}
                      y2={510}
                      stroke="rgba(255,255,255,0.035)"
                      strokeDasharray="3 6"
                    />
                    <text
                      x={col.x}
                      y={30}
                      textAnchor="middle"
                      fill={col.color}
                      fontSize="10"
                      fontFamily="monospace"
                      letterSpacing="2.2"
                      opacity="0.75"
                    >
                      {col.label}
                    </text>
                  </g>
                ))}

                {/* Edges */}
                {edges.map(({ from, to, key }) => {
                  const connectedToSelected =
                    from.id === selectedNode.id || to.id === selectedNode.id;
                  const inActiveDomain =
                    activeDomain !== "all" &&
                    (from.domain === activeDomain || to.domain === activeDomain);
                  return (
                    <line
                      key={key}
                      x1={from.x}
                      y1={from.y}
                      x2={to.x}
                      y2={to.y}
                      stroke={
                        connectedToSelected
                          ? selectedDomain.accent
                          : inActiveDomain
                          ? "rgba(255,255,255,0.2)"
                          : "rgba(255,255,255,0.06)"
                      }
                      strokeWidth={connectedToSelected ? 1.8 : 1}
                      strokeOpacity={connectedToSelected ? 0.85 : 0.7}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Nodes */}
                {skillNodes.map((node) => {
                  const domain = skillDomains.find((d) => d.id === node.domain)!;
                  const isSelected = node.id === selectedNode.id;
                  const isNeighbor = selectedNode.connections.includes(node.id);
                  const active = isHighlightedNode(node);

                  return (
                    <g
                      key={node.id}
                      onClick={() => setSelectedId(node.id)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedId(node.id);
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      aria-label={`${node.label} — ${node.stage}`}
                      className="cursor-pointer focus:outline-none"
                    >
                      {isSelected ? (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={24}
                          fill={domain.accent}
                          fillOpacity={0.14}
                          stroke={domain.accent}
                          strokeOpacity={0.55}
                          strokeWidth={1}
                        />
                      ) : null}

                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isSelected ? 10 : isNeighbor ? 7.5 : 5.5}
                        fill={
                          isSelected
                            ? domain.accent
                            : active
                            ? "#151821"
                            : "#0c0d11"
                        }
                        stroke={
                          isSelected || isNeighbor
                            ? domain.accent
                            : active
                            ? "rgba(255,255,255,0.38)"
                            : "rgba(255,255,255,0.16)"
                        }
                        strokeWidth={isSelected ? 2 : 1.3}
                        className="transition-all duration-300"
                      />

                      <text
                        x={node.x}
                        y={node.y + 24}
                        textAnchor="middle"
                        fill={
                          isSelected
                            ? "#ffffff"
                            : isNeighbor || active
                            ? "#d6dce5"
                            : "#5a5e68"
                        }
                        fontSize={isSelected ? "12" : "10.5"}
                        fontFamily="var(--font-mono), monospace"
                        fontWeight={isSelected ? 600 : 400}
                        className="transition-colors duration-300"
                      >
                        {node.shortLabel}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Mobile Accessible Chip Selector */}
            <div className="space-y-6 p-5 sm:hidden">
              {skillDomains
                .filter((d) => activeDomain === "all" || d.id === activeDomain)
                .map((domain) => (
                  <div key={domain.id}>
                    <div className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#a1a1aa]">
                      <span
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: domain.accent }}
                      />
                      <span>{domain.title}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillNodes
                        .filter((n) => n.domain === domain.id)
                        .map((node) => (
                          <button
                            key={node.id}
                            type="button"
                            onClick={() => setSelectedId(node.id)}
                            className={`rounded-full border px-3 py-1.5 font-mono text-[11px] transition-all ${
                              node.id === selectedNode.id
                                ? "border-white/40 bg-white/10 text-[#f4f4f5]"
                                : "border-white/10 bg-white/[0.02] text-[#a1a1aa]"
                            }`}
                          >
                            {node.shortLabel}
                          </button>
                        ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* Selected Node Inspector with Architectural Radar Visual */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0b0f] p-6 sm:p-7 lg:col-span-4">
            {/* Subtle radial atmospheric accent matching active domain */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full opacity-20 blur-[70px] transition-colors duration-500"
              style={{ backgroundColor: selectedDomain.accent }}
            />

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNode.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.28 }}
                className="relative z-10"
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]"
                    style={{ color: selectedDomain.accent }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: selectedDomain.accent }}
                    />
                    {selectedDomain.title}
                  </span>
                  <span className="rounded-full border border-white/10 bg-[#050507]/60 px-2.5 py-0.5 font-mono text-[10px] text-[#a1a1aa]">
                    {selectedNode.stage}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-medium tracking-tight text-[#f4f4f5]">
                  {selectedNode.label}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa]">
                  {selectedNode.focus}
                </p>

                {/* Interactive Local Sub-Topology Visual */}
                <div className="mt-6 rounded-xl border border-white/[0.07] bg-[#050609]/85 p-3">
                  <div className="mb-1 flex items-center justify-between px-1 font-mono text-[9px] uppercase tracking-[0.18em] text-[#686c75]">
                    <span className="inline-flex items-center gap-1.5">
                      <Network className="h-3 w-3" aria-hidden="true" />
                      Local Dependency Ring
                    </span>
                    <span style={{ color: selectedDomain.accent }}>
                      {selectedNode.connections.length} links
                    </span>
                  </div>
                  <svg
                    viewBox="0 0 260 156"
                    className="h-auto w-full"
                    aria-hidden="true"
                  >
                    {/* Concentric precision radar rings */}
                    <circle
                      cx="130"
                      cy="78"
                      r="58"
                      fill="none"
                      stroke="rgba(255,255,255,0.06)"
                      strokeDasharray="2 6"
                    />
                    <circle
                      cx="130"
                      cy="78"
                      r="34"
                      fill="none"
                      stroke={selectedDomain.accent}
                      strokeOpacity="0.18"
                    />
                    {/* Spokes + neighbor nodes */}
                    {selectedNode.connections.map((connId, i) => {
                      const target = nodeMap.get(connId);
                      if (!target) return null;
                      const targetDomain = skillDomains.find(
                        (d) => d.id === target.domain
                      )!;
                      const angle =
                        (i / Math.max(selectedNode.connections.length, 1)) *
                          Math.PI *
                          2 -
                        Math.PI / 2;
                      const tx = 130 + Math.cos(angle) * 58;
                      const ty = 78 + Math.sin(angle) * 52;
                      return (
                        <g key={connId}>
                          <line
                            x1="130"
                            y1="78"
                            x2={tx}
                            y2={ty}
                            stroke={targetDomain.accent}
                            strokeOpacity="0.45"
                            strokeWidth="1"
                          />
                          <circle
                            cx={tx}
                            cy={ty}
                            r="5"
                            fill="#0c0e13"
                            stroke={targetDomain.accent}
                            strokeWidth="1.4"
                          />
                          <text
                            x={tx}
                            y={ty + (ty < 78 ? -10 : 14)}
                            textAnchor="middle"
                            fill="#cbd5e1"
                            fontSize="8.5"
                            fontFamily="monospace"
                          >
                            {target.shortLabel}
                          </text>
                        </g>
                      );
                    })}
                    {/* Center focused node */}
                    <circle
                      cx="130"
                      cy="78"
                      r="14"
                      fill={selectedDomain.accent}
                      fillOpacity="0.16"
                      stroke={selectedDomain.accent}
                      strokeWidth="1.3"
                    />
                    <circle
                      cx="130"
                      cy="78"
                      r="4.5"
                      fill={selectedDomain.accent}
                    />
                  </svg>
                </div>

                <div className="mt-5 border-t border-white/[0.08] pt-4">
                  <p className="mb-2.5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
                    <Layers className="h-3 w-3" aria-hidden="true" />
                    Connected Concepts
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {selectedNode.connections.map((connId) => {
                      const target = nodeMap.get(connId);
                      if (!target) return null;
                      return (
                        <button
                          key={connId}
                          type="button"
                          onClick={() => setSelectedId(connId)}
                          className="rounded-full border border-white/12 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#d6dce5] transition-colors hover:border-[#c8a97e]/60 hover:text-white"
                        >
                          {target.shortLabel}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="relative z-10 mt-6 border-t border-white/[0.06] pt-4 font-mono text-[10px] leading-relaxed text-[#686c75]">
              Stage labels reflect current academic &amp; project focus honestly —
              no inflated scores or synthetic rankings.
            </div>
          </div>
        </div>

        {/* Clean Four-Column Domain Index */}
        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-4">
          {skillDomains.map((domain) => {
            const items = skillNodes.filter((n) => n.domain === domain.id);
            return (
              <div key={domain.id} className="bg-[#07080b] p-6">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
                  <span style={{ color: domain.accent }}>{domain.index}</span>
                  <span className="text-[#686c75]">{items.length} topics</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-medium text-[#f4f4f5]">
                  {domain.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#686c75]">
                  {domain.summary}
                </p>
                <ul className="mt-5 space-y-1.5">
                  {items.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`text-left text-xs transition-colors hover:text-[#f4f4f5] ${
                          selectedId === item.id
                            ? "font-medium text-[#f4f4f5]"
                            : "text-[#a1a1aa]"
                        }`}
                      >
                        {item.label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
