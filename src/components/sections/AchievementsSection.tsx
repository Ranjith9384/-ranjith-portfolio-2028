"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import Image from "next/image";
import { achievements, certifications } from "@/data/achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";

function AchievementEmblem({ id }: { id: string }) {
  if (id === "world-record") {
    return (
      <svg
        viewBox="0 0 360 220"
        aria-hidden="true"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <radialGradient id="wrGlow" cx="50%" cy="52%" r="48%">
            <stop offset="0%" stopColor="#c8a97e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#050507" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill="url(#wrGlow)" />
        {/* Concentric distance arc */}
        <circle cx="180" cy="118" r="82" stroke="rgba(255,255,255,0.08)" strokeDasharray="3 8" />
        <path
          d="M 104 148 A 82 82 0 1 1 256 148"
          stroke="#c8a97e"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <circle cx="104" cy="148" r="3.5" fill="#d6dce5" />
        <circle cx="256" cy="148" r="4" fill="#c8a97e" />
        {/* Inner horizontal precision rail */}
        <line x1="78" y1="118" x2="282" y2="118" stroke="rgba(255,255,255,0.07)" />
        <text
          x="180"
          y="112"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="34"
          fontWeight="600"
          fontFamily="var(--font-space-grotesk), sans-serif"
          letterSpacing="-1.5"
        >
          600 KM
        </text>
        <text
          x="180"
          y="136"
          textAnchor="middle"
          fill="#c8a97e"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="3"
        >
          ENDURANCE RECORD
        </text>
        <text
          x="180"
          y="194"
          textAnchor="middle"
          fill="rgba(161,161,170,0.45)"
          fontSize="8.5"
          fontFamily="monospace"
          letterSpacing="2"
        >
          AUTHENTIC PHOTO / CERT SLOT
        </text>
      </svg>
    );
  }

  if (id === "national-silver") {
    return (
      <svg
        viewBox="0 0 360 220"
        aria-hidden="true"
        className="h-full w-full"
        fill="none"
      >
        <defs>
          <radialGradient id="silGlow" cx="50%" cy="48%" r="48%">
            <stop offset="0%" stopColor="#d6dce5" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#050507" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="360" height="220" fill="url(#silGlow)" />
        {/* Dual medal ribbons */}
        <path d="M 134 26 L 148 76 L 122 76 Z" fill="rgba(200,169,126,0.16)" stroke="rgba(200,169,126,0.45)" />
        <path d="M 226 26 L 238 76 L 212 76 Z" fill="rgba(214,220,229,0.12)" stroke="rgba(214,220,229,0.35)" />
        {/* Dual Silver Medallions */}
        <circle cx="135" cy="116" r="40" fill="#0d1016" stroke="#d6dce5" strokeWidth="1.5" />
        <circle cx="135" cy="116" r="32" stroke="rgba(214,220,229,0.32)" strokeDasharray="2 4" />
        <text
          x="135"
          y="121"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="16"
          fontWeight="600"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          02
        </text>

        <circle cx="225" cy="116" r="40" fill="#0d1016" stroke="#d6dce5" strokeWidth="1.5" />
        <circle cx="225" cy="116" r="32" stroke="rgba(200,169,126,0.4)" strokeDasharray="2 4" />
        <text
          x="225"
          y="121"
          textAnchor="middle"
          fill="#f4f4f5"
          fontSize="16"
          fontWeight="600"
          fontFamily="var(--font-space-grotesk), sans-serif"
        >
          02
        </text>
        <text
          x="180"
          y="174"
          textAnchor="middle"
          fill="#d6dce5"
          fontSize="9"
          fontFamily="monospace"
          letterSpacing="2.8"
        >
          2× SILVER · 2017–18
        </text>
        <text
          x="180"
          y="194"
          textAnchor="middle"
          fill="rgba(161,161,170,0.45)"
          fontSize="8.5"
          fontFamily="monospace"
          letterSpacing="2"
        >
          AUTHENTIC PHOTO / CERT SLOT
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 360 220"
      aria-hidden="true"
      className="h-full w-full"
      fill="none"
    >
      <defs>
        <radialGradient id="distGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#5b8def" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#050507" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="360" height="220" fill="url(#distGlow)" />
      {/* Precision track oval lanes */}
      <rect x="64" y="54" width="232" height="108" rx="54" stroke="rgba(255,255,255,0.1)" />
      <rect x="80" y="68" width="200" height="80" rx="40" stroke="rgba(91,141,239,0.45)" />
      <rect x="96" y="82" width="168" height="52" rx="26" stroke="rgba(200,169,126,0.4)" strokeDasharray="4 6" />
      <circle cx="180" cy="68" r="3" fill="#5b8def" />
      <circle cx="244" cy="148" r="3" fill="#c8a97e" />
      <text
        x="180"
        y="112"
        textAnchor="middle"
        fill="#f4f4f5"
        fontSize="16"
        fontWeight="500"
        fontFamily="var(--font-space-grotesk), sans-serif"
        letterSpacing="3"
      >
        DISTRICT
      </text>
      <text
        x="180"
        y="128"
        textAnchor="middle"
        fill="#8fb2f3"
        fontSize="8.5"
        fontFamily="monospace"
        letterSpacing="2.4"
      >
        CHAMPIONSHIP CIRCUIT
      </text>
      <text
        x="180"
        y="194"
        textAnchor="middle"
        fill="rgba(161,161,170,0.45)"
        fontSize="8.5"
        fontFamily="monospace"
        letterSpacing="2"
      >
        AUTHENTIC PHOTO / CERT SLOT
      </text>
    </svg>
  );
}

export function AchievementsSection() {
  const verifiedCerts = certifications.filter((c) => c.verified);
  const pendingCerts = certifications.filter((c) => !c.verified);

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="relative scroll-mt-20 border-t border-white/[0.06] bg-[#07080b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionHeader
          index="05"
          label="Discipline & Recognition"
          title={
            <span id="achievements-heading">
              Endurance beyond{" "}
              <span className="font-serif italic font-normal text-[#c8a97e]">
                the terminal
              </span>
              .
            </span>
          }
          description="Competitive roller-skating milestones presented as evidence of consistency, preparation, and grit — paired with a verification-first certification archive."
        />

        {/* Roller Skating Achievements */}
        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {achievements.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: idx * 0.08, duration: 0.7 }}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0c10] transition-colors hover:border-white/[0.18]"
            >
              {/* Authentic Media or Bespoke Geometric Milestone Emblem */}
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#06070a]">
                {item.imagePath ? (
                  <Image
                    src={item.imagePath}
                    alt={`${item.title} photograph or certificate`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                ) : (
                  <AchievementEmblem id={item.id} />
                )}
                <span className="absolute left-4 top-4 rounded-full border border-white/10 bg-[#050507]/80 px-2.5 py-1 font-mono text-[10px] text-[#c8a97e] backdrop-blur-sm">
                  {item.index}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
                      {item.timeframe}
                    </span>
                    <span className="font-display text-xl font-medium text-[#c8a97e]">
                      {item.metricValue}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-medium tracking-tight text-[#f4f4f5]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#a1a1aa]">
                    {item.description}
                  </p>
                </div>
                <p className="mt-6 border-t border-white/[0.06] pt-4 font-serif text-base italic text-[#d6dce5]">
                  “{item.takeaway}”
                </p>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Verification-First Certification Gallery */}
        <div className="mt-24 border-t border-white/[0.08] pt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="mb-3 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#a1a1aa]">
                <Award className="h-3.5 w-3.5 text-[#c8a97e]" aria-hidden="true" />
                <span>Certification Vault</span>
              </div>
              <h3 className="font-display text-2xl font-medium tracking-tight text-[#f4f4f5] sm:text-3xl">
                Verified credentials &amp; archive slots
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#686c75]">
              Only credentials with uploaded proof and verification details are
              displayed as verified. Pending entries below remain clearly marked
              until certificate assets are attached in{" "}
              <code className="text-[#a1a1aa]">src/data/achievements.ts</code>.
            </p>
          </div>

          {verifiedCerts.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {verifiedCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between rounded-2xl border border-[#7fa67a]/35 bg-[#0a0d0b] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#a1a1aa]">
                        {cert.issuer}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#7fa67a]/15 px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.14em] text-[#9bc196]">
                        <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                        Verified
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-medium text-[#f4f4f5]">
                      {cert.title}
                    </h4>
                  </div>
                  {cert.verificationUrl ? (
                    <a
                      href={cert.verificationUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-[#c8a97e] hover:underline"
                    >
                      Verify Credential
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ))}
            </div>
          ) : null}

          {pendingCerts.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {pendingCerts.map((cert) => (
                <div
                  key={cert.id}
                  className="rounded-xl border border-dashed border-white/[0.12] bg-white/[0.015] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#686c75]">
                      {cert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-[#a1a1aa]">
                      <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                      Pending Proof
                    </span>
                  </div>
                  <h4 className="mt-2.5 font-display text-base font-medium text-[#d6dce5]">
                    {cert.title}
                  </h4>
                  <p className="mt-1.5 font-mono text-[10px] leading-relaxed text-[#686c75]">
                    {cert.note}
                  </p>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
