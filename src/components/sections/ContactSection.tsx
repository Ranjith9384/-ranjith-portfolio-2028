"use client";

import { motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
} from "lucide-react";
import { useState } from "react";
import { siteConfig } from "@/data/profile";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  };

  return (
    <footer
      id="contact"
      aria-labelledby="contact-heading"
      className="relative scroll-mt-20 overflow-hidden border-t border-white/[0.08] bg-[#050507]"
    >
      {/* Subtle bottom horizon light + architectural arc */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-180px] left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-[#c8a97e]/[0.07] blur-[130px]"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 320"
        className="pointer-events-none absolute right-[-120px] top-[-40px] hidden h-[360px] w-[900px] opacity-35 lg:block"
        fill="none"
      >
        <circle cx="880" cy="40" r="260" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 10" />
        <circle cx="880" cy="40" r="190" stroke="rgba(200,169,126,0.22)" />
        <circle cx="690" cy="40" r="3" fill="#c8a97e" />
      </svg>

      <div className="relative mx-auto max-w-7xl px-5 pb-12 pt-24 sm:px-8 sm:pt-32 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.22em] text-[#a1a1aa]">
            <span className="text-[#c8a97e]">07</span>
            <span className="h-px w-8 bg-white/15" aria-hidden="true" />
            <span>Initiate Contact</span>
          </div>

          <h2
            id="contact-heading"
            className="max-w-5xl font-display text-[clamp(2.2rem,5.8vw,4.9rem)] font-medium uppercase leading-[0.98] tracking-[-0.04em] text-[#f4f4f5]"
          >
            Have an interesting problem?
            <span className="mt-2 block text-[#d6dce5]">
              Let&apos;s build something{" "}
              <span className="font-serif text-[1.08em] font-normal italic lowercase text-[#c8a97e]">
                meaningful.
              </span>
            </span>
          </h2>

          {/* Direct Action Row */}
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${siteConfig.email}`}
              className="group inline-flex items-center gap-2.5 rounded-full bg-[#f4f4f5] px-7 py-4 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#050507] transition-colors hover:bg-[#c8a97e]"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{siteConfig.email}</span>
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#d6dce5] transition-colors hover:border-[#c8a97e]/60 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#7fa67a]" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2 rounded-full border border-[#c8a97e]/45 bg-[#c8a97e]/10 px-6 py-4 font-mono text-[11px] uppercase tracking-[0.16em] text-[#f4f4f5] transition-colors hover:bg-[#c8a97e]/20"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume PDF</span>
            </a>
          </div>

          {/* Social Links Grid */}
          <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0a0b0f] p-5 transition-all hover:border-white/25"
            >
              <div className="flex items-center gap-3.5">
                <Github className="h-5 w-5 text-[#d6dce5]" aria-hidden="true" />
                <div>
                  <div className="font-display text-base font-medium text-[#f4f4f5]">
                    GitHub
                  </div>
                  <div className="font-mono text-[11px] text-[#686c75]">
                    @Ranjith9384
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#686c75] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8a97e]"
                aria-hidden="true"
              />
            </a>

            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0a0b0f] p-5 transition-all hover:border-white/25"
            >
              <div className="flex items-center gap-3.5">
                <Linkedin className="h-5 w-5 text-[#d6dce5]" aria-hidden="true" />
                <div>
                  <div className="font-display text-base font-medium text-[#f4f4f5]">
                    LinkedIn
                  </div>
                  <div className="font-mono text-[11px] text-[#686c75]">
                    ranjith-krishnamoorthi
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#686c75] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8a97e]"
                aria-hidden="true"
              />
            </a>

            <a
              href={`mailto:${siteConfig.email}`}
              className="group flex items-center justify-between rounded-2xl border border-white/[0.08] bg-[#0a0b0f] p-5 transition-all hover:border-white/25 sm:col-span-2 lg:col-span-1"
            >
              <div className="flex items-center gap-3.5">
                <Mail className="h-5 w-5 text-[#d6dce5]" aria-hidden="true" />
                <div>
                  <div className="font-display text-base font-medium text-[#f4f4f5]">
                    Direct Email
                  </div>
                  <div className="font-mono text-[11px] text-[#686c75]">
                    Open for SWE conversations
                  </div>
                </div>
              </div>
              <ArrowUpRight
                className="h-4 w-4 text-[#686c75] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#c8a97e]"
                aria-hidden="true"
              />
            </a>
          </div>
        </motion.div>

        {/* Minimal Footer Bar */}
        <div className="mt-20 flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-7 font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75] sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {siteConfig.name} · {siteConfig.location}
          </div>

          <a
            href="#top"
            className="inline-flex items-center gap-2 self-start text-[#a1a1aa] transition-colors hover:text-[#c8a97e] sm:self-auto"
          >
            <span>Back to Top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
