"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { siteConfig } from "@/data/profile";

function formatISTTime() {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).format(new Date());
  } catch {
    return "";
  }
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [istTime, setIstTime] = useState<string>("");

  useEffect(() => {
    setIstTime(formatISTTime());
    const timer = window.setInterval(() => setIstTime(formatISTTime()), 30000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navItems.map((item) =>
      item.href.replace("#", "")
    );
    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(id);
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-40 transition-all duration-500 ${
          scrolled
            ? "border-b border-white/[0.08] bg-[#050507]/82 backdrop-blur-xl"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:h-[72px] sm:px-8 lg:px-12">
          {/* Brand + Telemetry */}
          <a
            href="#top"
            className="group flex items-center gap-3 focus-visible:outline-offset-4"
            aria-label="Ranjith Krishnamoorthi — back to top"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] font-display text-xs font-semibold tracking-wider text-[#f4f4f5] transition-colors group-hover:border-[#c8a97e]/60 group-hover:text-[#c8a97e]">
              {siteConfig.shortName}
            </span>
            <span className="hidden flex-col sm:flex">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#f4f4f5]">
                Ranjith.K
              </span>
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#686c75]">
                CBE, IN {istTime ? `· ${istTime} IST` : ""}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 rounded-full border border-white/[0.07] bg-white/[0.025] px-2 py-1 backdrop-blur-md lg:flex"
          >
            {siteConfig.navItems.map((item) => {
              const id = item.href.replace("#", "");
              const isActive = activeId === id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative rounded-full px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] transition-colors ${
                    isActive
                      ? "text-[#f4f4f5]"
                      : "text-[#a1a1aa] hover:text-[#f4f4f5]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/12 bg-white/[0.07]"
                    />
                  ) : null}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.resumeUrl}
              download
              className="hidden items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-[#f4f4f5] transition-all hover:border-[#c8a97e]/60 hover:bg-[#c8a97e]/10 sm:inline-flex"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.03] text-[#f4f4f5] transition-colors hover:border-white/30 lg:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 bg-[#050507]/96 backdrop-blur-2xl lg:hidden"
          >
            <div className="flex h-full flex-col justify-between px-6 py-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#a1a1aa]">
                  Navigation
                </span>
                <button
                  type="button"
                  onClick={() => setMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[#f4f4f5]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <nav className="flex flex-col gap-2">
                {siteConfig.navItems.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.04, duration: 0.3 }}
                    className="group flex items-baseline justify-between border-b border-white/[0.08] py-3.5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-[#c8a97e]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-3xl font-medium tracking-tight text-[#f4f4f5] transition-colors group-hover:text-[#c8a97e]">
                        {item.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="h-5 w-5 text-[#686c75] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#c8a97e]"
                      aria-hidden="true"
                    />
                  </motion.a>
                ))}
              </nav>

              <div className="flex flex-col gap-3">
                <a
                  href={siteConfig.resumeUrl}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#c8a97e]/50 bg-[#c8a97e]/10 px-6 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#f4f4f5]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Download Resume
                </a>
                <p className="text-center font-mono text-[10px] uppercase tracking-[0.18em] text-[#686c75]">
                  {siteConfig.location}
                </p>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
