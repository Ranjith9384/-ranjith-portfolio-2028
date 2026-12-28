"use client";

import { motion } from "framer-motion";
import { Award, CheckCircle2, Clock, ExternalLink, ImagePlus } from "lucide-react";
import Image from "next/image";
import { achievements, certifications } from "@/data/achievements";
import { SectionHeader } from "@/components/ui/SectionHeader";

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
              className="flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0a0c10]"
            >
              {/* Media / Certificate Slot */}
              <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden border-b border-white/[0.07] bg-[#06070a]">
                {item.imagePath ? (
                  <Image
                    src={item.imagePath}
                    alt={`${item.title} photograph or certificate`}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-2 px-6 text-center">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-dashed border-white/15 text-[#686c75]">
                      <ImagePlus className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <span className="font-mono text-[10px] leading-relaxed text-[#686c75]">
                      {item.mediaPlaceholderLabel}
                    </span>
                  </div>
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
