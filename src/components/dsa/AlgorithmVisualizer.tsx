"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";

type AlgoMode = "two-pointers" | "sliding-window" | "binary-search";

interface StepFrame {
  array: number[];
  left?: number;
  right?: number;
  mid?: number;
  windowRange?: [number, number];
  foundIndices?: number[];
  note: string;
  metric: string;
  activeLine: number;
}

const TWO_POINTER_ARR = [2, 4, 7, 11, 15, 19, 23];
const TWO_POINTER_TARGET = 26;
const TWO_POINTER_STEPS: StepFrame[] = [
  {
    array: TWO_POINTER_ARR,
    left: 0,
    right: 6,
    note: "Initialize L=0 (2), R=6 (23). Sum = 25 < 26 → advance L.",
    metric: "sum = 25",
    activeLine: 4,
  },
  {
    array: TWO_POINTER_ARR,
    left: 1,
    right: 6,
    note: "L=1 (4), R=6 (23). Sum = 27 > 26 → decrement R.",
    metric: "sum = 27",
    activeLine: 4,
  },
  {
    array: TWO_POINTER_ARR,
    left: 1,
    right: 5,
    note: "L=1 (4), R=5 (19). Sum = 23 < 26 → advance L.",
    metric: "sum = 23",
    activeLine: 4,
  },
  {
    array: TWO_POINTER_ARR,
    left: 2,
    right: 5,
    foundIndices: [2, 5],
    note: "L=2 (7), R=5 (19). Sum = 26 == target → pair found in O(n)!",
    metric: "sum = 26 ✓",
    activeLine: 3,
  },
];

const SLIDING_ARR = [3, 1, 5, 2, 8, 4, 2, 6];
const SLIDING_STEPS: StepFrame[] = [
  {
    array: SLIDING_ARR,
    windowRange: [0, 2],
    note: "Window [0..2]: 3 + 1 + 5 = 9. Current max = 9.",
    metric: "window = 9 · max = 9",
    activeLine: 2,
  },
  {
    array: SLIDING_ARR,
    windowRange: [1, 3],
    note: "Slide right: drop 3, add 2 → 1 + 5 + 2 = 8. Max stays 9.",
    metric: "window = 8 · max = 9",
    activeLine: 3,
  },
  {
    array: SLIDING_ARR,
    windowRange: [2, 4],
    note: "Slide right: drop 1, add 8 → 5 + 2 + 8 = 15. New max = 15.",
    metric: "window = 15 · max = 15",
    activeLine: 4,
  },
  {
    array: SLIDING_ARR,
    windowRange: [3, 5],
    note: "Slide right: drop 5, add 4 → 2 + 8 + 4 = 14. Max stays 15.",
    metric: "window = 14 · max = 15",
    activeLine: 3,
  },
  {
    array: SLIDING_ARR,
    windowRange: [4, 6],
    foundIndices: [2, 3, 4],
    note: "Window [4..6]: 8 + 4 + 2 = 14. Global maximum was [2..4] = 15.",
    metric: "best = 15 ✓",
    activeLine: 4,
  },
];

const BINARY_ARR = [5, 11, 18, 24, 31, 42, 56, 68, 79];
const BINARY_TARGET = 56;
const BINARY_STEPS: StepFrame[] = [
  {
    array: BINARY_ARR,
    left: 0,
    right: 8,
    mid: 4,
    note: "Search space [0..8]. Mid=4 (31) < 56 → discard left half.",
    metric: "target = 56 · mid = 31",
    activeLine: 4,
  },
  {
    array: BINARY_ARR,
    left: 5,
    right: 8,
    mid: 6,
    foundIndices: [6],
    note: "Search space [5..8]. Mid=6 (56) == 56 → found in 2 probes!",
    metric: "target = 56 ✓",
    activeLine: 3,
  },
];

const ALGO_META: Record<
  AlgoMode,
  {
    label: string;
    prompt: string;
    complexity: string;
    steps: StepFrame[];
    lines: string[];
  }
> = {
  "two-pointers": {
    label: "Two Pointers",
    prompt: `Find sorted pair summing to ${TWO_POINTER_TARGET}`,
    complexity: "O(n) time · O(1) space",
    steps: TWO_POINTER_STEPS,
    lines: [
      "int l = 0, r = nums.length - 1;",
      "while (l < r) {",
      "  int sum = nums[l] + nums[r];",
      "  if (sum == target) return new int[]{l, r};",
      "  if (sum < target) l++; else r--;",
      "}",
    ],
  },
  "sliding-window": {
    label: "Sliding Window",
    prompt: "Max sum of contiguous subarray (k = 3)",
    complexity: "O(n) time · O(1) space",
    steps: SLIDING_STEPS,
    lines: [
      "int win = 0, best = 0;",
      "for (int i = 0; i < nums.length; i++) {",
      "  win += nums[i];",
      "  if (i >= k) win -= nums[i - k];",
      "  if (i >= k - 1) best = Math.max(best, win);",
      "}",
    ],
  },
  "binary-search": {
    label: "Binary Search",
    prompt: `Locate target value ${BINARY_TARGET}`,
    complexity: "O(log n) time · O(1) space",
    steps: BINARY_STEPS,
    lines: [
      "int l = 0, r = nums.length - 1;",
      "while (l <= r) {",
      "  int m = l + (r - l) / 2;",
      "  if (nums[m] == target) return m;",
      "  if (nums[m] < target) l = m + 1; else r = m - 1;",
      "}",
    ],
  },
};

export function AlgorithmVisualizer() {
  const [mode, setMode] = useState<AlgoMode>("two-pointers");
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const meta = ALGO_META[mode];
  const frame = meta.steps[stepIdx] ?? meta.steps[0];
  const maxVal = Math.max(...frame.array);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [mode]);

  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= meta.steps.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1250);
    return () => window.clearInterval(timer);
  }, [playing, meta.steps.length]);

  const progressPct = ((stepIdx + 1) / meta.steps.length) * 100;

  return (
    <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-[#08090c]">
      {/* Header / Mode Switch */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] bg-[#0b0d12] px-5 py-3.5">
        <div role="tablist" aria-label="Algorithm pattern" className="flex flex-wrap gap-1.5">
          {(Object.keys(ALGO_META) as AlgoMode[]).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              onClick={() => setMode(key)}
              className={`rounded-full px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.15em] transition-all ${
                mode === key
                  ? "bg-[#c8a97e]/20 text-[#f4f4f5] ring-1 ring-[#c8a97e]/50"
                  : "text-[#a1a1aa] hover:text-[#f4f4f5]"
              }`}
            >
              {ALGO_META[key].label}
            </button>
          ))}
        </div>

        <span className="font-mono text-[10px] text-[#a1a1aa]">
          {meta.complexity}
        </span>
      </div>

      {/* Step progress hairline */}
      <div className="h-[2px] w-full bg-white/[0.04]">
        <motion.div
          animate={{ width: `${progressPct}%` }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="h-full bg-gradient-to-r from-[#5b8def] via-[#c8a97e] to-[#7fa67a]"
        />
      </div>

      <div className="grid grid-cols-1 gap-6 p-5 sm:p-6 lg:grid-cols-12">
        {/* Animated Bar + Pointer Stage */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-display text-base font-medium text-[#f4f4f5]">
                {meta.prompt}
              </p>
              <span className="rounded-full border border-[#c8a97e]/30 bg-[#c8a97e]/[0.08] px-3 py-1 font-mono text-[10px] text-[#e3caa5]">
                {frame.metric}
              </span>
            </div>

            {/* Proportional Animated Array Bars */}
            <div className="relative mt-6 rounded-xl border border-white/[0.06] bg-[#050609] px-3 pb-4 pt-6 sm:px-5">
              {/* Subtle horizontal reference grid */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-4 bottom-12 top-6 flex flex-col justify-between"
              >
                <div className="border-t border-dashed border-white/[0.05]" />
                <div className="border-t border-dashed border-white/[0.05]" />
                <div className="border-t border-dashed border-white/[0.05]" />
              </div>

              <div className="relative flex h-40 items-end justify-center gap-1.5 sm:h-44 sm:gap-2.5">
                {frame.array.map((val, idx) => {
                  const isFound = frame.foundIndices?.includes(idx);
                  const isL = frame.left === idx;
                  const isR = frame.right === idx;
                  const isM = frame.mid === idx;
                  const inWindow =
                    frame.windowRange &&
                    idx >= frame.windowRange[0] &&
                    idx <= frame.windowRange[1];
                  const isOutOfBinaryRange =
                    mode === "binary-search" &&
                    frame.left !== undefined &&
                    frame.right !== undefined &&
                    (idx < frame.left || idx > frame.right);

                  const barHeightPct = Math.max(22, Math.round((val / maxVal) * 86));

                  return (
                    <div
                      key={`${mode}-${idx}`}
                      className={`flex flex-1 max-w-[54px] flex-col items-center justify-end gap-1.5 transition-opacity duration-300 ${
                        isOutOfBinaryRange ? "opacity-30" : "opacity-100"
                      }`}
                    >
                      {/* Pointer badge */}
                      <div className="h-5">
                        {isL || isM || isR ? (
                          <motion.span
                            layout
                            transition={{ type: "spring", stiffness: 360, damping: 28 }}
                            className={`inline-flex items-center justify-center rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider ${
                              isM
                                ? "bg-[#5b8def]/25 text-[#9bc0ff] ring-1 ring-[#5b8def]/50"
                                : "bg-[#c8a97e]/20 text-[#e7cea9] ring-1 ring-[#c8a97e]/50"
                            }`}
                          >
                            {[isL ? "L" : "", isM ? "M" : "", isR ? "R" : ""]
                              .filter(Boolean)
                              .join("/")}
                          </motion.span>
                        ) : null}
                      </div>

                      {/* Magnitude bar */}
                      <motion.div
                        layout
                        animate={{
                          height: `${barHeightPct}px`,
                          scale: isFound ? 1.04 : 1,
                        }}
                        transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                        className={`relative flex w-full items-start justify-center rounded-t-lg border pt-1.5 font-mono text-[11px] font-medium transition-colors duration-300 ${
                          isFound
                            ? "border-[#7fa67a] bg-gradient-to-t from-[#7fa67a]/20 to-[#7fa67a]/45 text-white shadow-[0_0_24px_-6px_rgba(127,166,122,0.7)]"
                            : isM
                            ? "border-[#5b8def] bg-gradient-to-t from-[#5b8def]/18 to-[#5b8def]/42 text-white shadow-[0_0_22px_-6px_rgba(91,141,239,0.6)]"
                            : isL || isR || inWindow
                            ? "border-[#c8a97e]/80 bg-gradient-to-t from-[#c8a97e]/14 to-[#c8a97e]/34 text-[#f4f4f5]"
                            : "border-white/[0.1] bg-gradient-to-t from-white/[0.02] to-white/[0.08] text-[#a1a1aa]"
                        }`}
                      >
                        {val}
                      </motion.div>

                      <span className="font-mono text-[9px] text-[#5c606a]">
                        [{idx}]
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Sliding window active bracket indicator */}
              {mode === "sliding-window" && frame.windowRange ? (
                <div className="mt-2 flex items-center justify-center gap-2 font-mono text-[10px] text-[#c8a97e]">
                  <span className="h-px w-6 bg-[#c8a97e]/50" aria-hidden="true" />
                  <span>
                    Active Window [{frame.windowRange[0]}..{frame.windowRange[1]}]
                  </span>
                  <span className="h-px w-6 bg-[#c8a97e]/50" aria-hidden="true" />
                </div>
              ) : null}
            </div>

            <p className="mt-4 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 font-mono text-xs leading-relaxed text-[#d6dce5]">
              <span className="mr-2 text-[#c8a97e]">
                Step {stepIdx + 1}/{meta.steps.length}
              </span>
              {frame.note}
            </p>
          </div>

          {/* Step Controls */}
          <div className="mt-5 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => Math.max(0, p - 1));
              }}
              disabled={stepIdx === 0}
              aria-label="Previous step"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#d6dce5] transition-colors hover:border-white/30 disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                if (stepIdx >= meta.steps.length - 1) setStepIdx(0);
                setPlaying((p) => !p);
              }}
              className="inline-flex items-center gap-2 rounded-full border border-[#c8a97e]/50 bg-[#c8a97e]/12 px-4 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#f4f4f5] transition-colors hover:bg-[#c8a97e]/20"
            >
              {playing ? (
                <>
                  <Pause className="h-3 w-3" aria-hidden="true" /> Pause
                </>
              ) : (
                <>
                  <Play className="h-3 w-3" aria-hidden="true" /> Auto Step
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx((p) => Math.min(meta.steps.length - 1, p + 1));
              }}
              disabled={stepIdx >= meta.steps.length - 1}
              aria-label="Next step"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#d6dce5] transition-colors hover:border-white/30 disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => {
                setPlaying(false);
                setStepIdx(0);
              }}
              aria-label="Reset visualizer"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-[#686c75] transition-colors hover:text-[#f4f4f5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Highlighted Java Reference Trace */}
        <div className="flex flex-col justify-between rounded-xl border border-white/[0.07] bg-[#050608] p-4 sm:p-5 lg:col-span-5">
          <div>
            <div className="mb-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
              <span>Execution Trace · Java</span>
              <span className="text-[#c8a97e]">{ALGO_META[mode].label}</span>
            </div>
            <div className="space-y-1 font-mono text-[11px] leading-[1.7]">
              {meta.lines.map((line, i) => {
                const active = frame.activeLine === i;
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-3 rounded-md px-2.5 py-1 transition-colors duration-300 ${
                      active
                        ? "bg-[#c8a97e]/[0.12] text-[#f4f4f5] ring-1 ring-inset ring-[#c8a97e]/35"
                        : "text-[#8e95a3]"
                    }`}
                  >
                    <span className="w-3 shrink-0 select-none text-[10px] text-[#525660]">
                      {i + 1}
                    </span>
                    <pre className="overflow-x-auto whitespace-pre">{line}</pre>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/[0.06] pt-3.5 font-mono text-[9px] uppercase tracking-[0.16em] text-[#686c75]">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-[#c8a97e]/75" />
              Pointer / Window
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-[#5b8def]/80" />
              Mid Probe
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-sm bg-[#7fa67a]/80" />
              Match / Best
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
