/**
 * @file OmniBrowserShowcase.tsx
 * Dedicated flagship milestone showcase for Omni Browser v1.0.0 —
 * Sowjith Anumola's first officially released Android application.
 * Uses verified screenshots from github.com/sowjithanumola/Omni-Browser
 * and a crisp vector recreation of the official Omni Browser app icon.
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Globe,
  Download,
  Github,
  ShieldCheck,
  Columns2,
  Search,
  Layers,
  Smartphone,
  ArrowUpRight
} from "lucide-react";

const OMNI_WEBSITE = "https://omni-browser-seven.vercel.app/";
const OMNI_REPO = "https://github.com/sowjithanumola/Omni-Browser";
const OMNI_RELEASE =
  "https://github.com/sowjithanumola/Omni-Browser/releases/tag/v1.0.0";

const HIGHLIGHTS = [
  {
    icon: Columns2,
    title: "Split-Screen Multitasking",
    detail: "Side-by-side panes built for Android phones and tablets."
  },
  {
    icon: Search,
    title: "7 Search Engines",
    detail: "Switch instantly between Brave, DuckDuckGo, Google, Bing & more."
  },
  {
    icon: Layers,
    title: "Flexible Tab Workspaces",
    detail: "Horizontal compact tabs, vertical sidebar, and recent recovery."
  },
  {
    icon: ShieldCheck,
    title: "Local Privacy Controls",
    detail: "Tracking prevention, HTTPS-only mode, cookies & private browsing."
  }
];

const SCREENSHOTS = [
  {
    id: "home",
    label: "Start Page",
    src: "/omni/home.jpg",
    alt: "Omni Browser Android start page with search and editable shortcuts"
  },
  {
    id: "split",
    label: "Split Screen",
    src: "/omni/split-screen.jpg",
    alt: "Omni Browser Android split-screen side-by-side browsing view"
  }
] as const;

/** Crisp vector recreation matching the official Omni Browser Android launcher icon */
function OmniAppIcon({ className = "w-14 h-14" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Omni Browser Android app icon"
    >
      <defs>
        <linearGradient id="omniRingOuter" x1="12" y1="12" x2="108" y2="108" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9CF4F4" />
          <stop offset="100%" stopColor="#4FD1D9" />
        </linearGradient>
        <linearGradient id="omniRingInner" x1="36" y1="36" x2="84" y2="84" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#0891B2" />
        </linearGradient>
        <linearGradient id="omniTile" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0B131B" />
          <stop offset="100%" stopColor="#03070B" />
        </linearGradient>
      </defs>
      {/* Rounded Android adaptive icon container */}
      <rect x="2" y="2" width="116" height="116" rx="28" fill="url(#omniTile)" />
      {/* Outer luminous ice-cyan halo ring */}
      <circle cx="60" cy="60" r="46" stroke="url(#omniRingOuter)" strokeWidth="8.5" />
      {/* Inner obsidian core */}
      <circle cx="60" cy="60" r="40" fill="#04080D" />
      {/* Iconic rotated white diamond frame */}
      <rect
        x="37"
        y="37"
        width="46"
        height="46"
        rx="8"
        transform="rotate(45 60 60)"
        fill="#F8FAFC"
      />
      {/* Subtle diagonal cut notches matching original icon */}
      <line x1="28" y1="28" x2="92" y2="92" stroke="#04080D" strokeWidth="2.8" />
      {/* Inner dark cutout + cyan compass ring */}
      <circle cx="60" cy="60" r="22" fill="#04080D" />
      <circle cx="60" cy="60" r="17.5" stroke="url(#omniRingInner)" strokeWidth="4.2" />
      {/* Compass needle pointing NE-SW */}
      <path
        d="M68.5 51.5L63.5 63.5L51.5 68.5L56.5 56.5L68.5 51.5Z"
        stroke="#F8FAFC"
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill="none"
      />
      <circle cx="60" cy="60" r="2.1" fill="#22D3EE" />
    </svg>
  );
}

export default function OmniBrowserShowcase() {
  const [activeShot, setActiveShot] = useState<(typeof SCREENSHOTS)[number]["id"]>("home");
  const currentShot = SCREENSHOTS.find((s) => s.id === activeShot) || SCREENSHOTS[0];

  return (
    <section
      id="omni-release"
      className="mb-32 scroll-mt-24 content-auto gpu-layer"
      aria-label="Omni Browser — First Official App Release"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: "some" }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="relative rounded-[2rem] border border-cyan-500/20 bg-gradient-to-br from-[#06131c]/95 via-[#070a13]/96 to-[#080d18]/95 overflow-hidden shadow-[0_30px_90px_-20px_rgba(0,0,0,0.85),0_0_60px_-20px_rgba(14,116,144,0.28)]"
      >
        {/* Top subtle cyan specular edge */}
        <div
          className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent"
          aria-hidden="true"
        />

        {/* Soft atmospheric radial lighting */}
        <div
          className="pointer-events-none absolute -top-32 right-0 w-[520px] h-[420px] rounded-full bg-cyan-500/12 blur-[110px]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-20 w-[400px] h-[360px] rounded-full bg-emerald-500/8 blur-[100px]"
          aria-hidden="true"
        />

        <div className="relative z-10 p-6 sm:p-10 lg:p-14 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN: Editorial Release Story & Actions */}
          <div className="lg:col-span-6 flex flex-col">
            {/* Milestone Line — Clean Unboxed Hierarchy + Single Badge */}
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/12 border border-cyan-400/35 text-[11px] font-mono font-semibold uppercase tracking-[0.12em] text-cyan-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-300 animate-pulse" aria-hidden="true" />
                First Official Release
              </span>
              <span className="text-xs font-mono text-zinc-400 flex items-center gap-2">
                <span className="text-white font-semibold">v1.0.0</span>
                <span className="text-zinc-600" aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-emerald-400/95">
                  <Smartphone size={12} aria-hidden="true" />
                  Android
                </span>
              </span>
            </div>

            {/* Brand Lockup: Vector App Icon + Display Title */}
            <div className="flex items-center gap-4 sm:gap-5 mb-5">
              <motion.div
                whileHover={{ scale: 1.06, rotate: -2 }}
                transition={{ type: "spring", stiffness: 320, damping: 20 }}
                className="relative shrink-0 rounded-[22px] shadow-[0_14px_34px_rgba(8,145,178,0.32)] ring-1 ring-cyan-300/30"
              >
                <OmniAppIcon className="w-16 h-16 sm:w-[76px] sm:h-[76px] block" />
              </motion.div>

              <div>
                <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white leading-[1.05]">
                  Omni Browser
                </h2>
                <p className="text-sm sm:text-base font-medium text-cyan-300/95 mt-1 tracking-tight">
                  My First Official App Release
                </p>
              </div>
            </div>

            {/* Description */}
            <p className="text-[15px] sm:text-base text-zinc-300 leading-relaxed max-w-xl mb-7">
              Omni Browser is an Android web browser designed for fast, calm, and
              dependable browsing. It features clean navigation, dependable tab
              management, and local privacy controls without unnecessary clutter.
            </p>

            {/* Key Features — Clean Hairline Grid (Zero Boxed Clutter) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 py-6 border-y border-white/[0.08] mb-7">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-3">
                    <span className="mt-0.5 text-cyan-400 shrink-0">
                      <Icon size={16} aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-[13px] font-semibold text-white leading-snug">
                        {item.title}
                      </h3>
                      <p className="text-xs text-zinc-400 leading-relaxed mt-0.5">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Release Action Buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={OMNI_RELEASE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#031016] text-sm font-bold tracking-tight transition-all duration-200 shadow-[0_0_28px_rgba(34,211,238,0.3)] hover:shadow-[0_0_34px_rgba(34,211,238,0.5)] hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Download size={16} aria-hidden="true" />
                <span>Download APK</span>
              </a>

              <a
                href={OMNI_WEBSITE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.07] hover:bg-white/[0.13] border border-white/15 hover:border-cyan-400/40 text-white text-sm font-semibold tracking-tight transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Globe size={15} className="text-cyan-300" aria-hidden="true" />
                <span>Visit Website</span>
                <ArrowUpRight size={14} className="text-zinc-400" aria-hidden="true" />
              </a>

              <a
                href={OMNI_REPO}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-transparent hover:bg-white/[0.06] border border-white/10 hover:border-white/25 text-zinc-300 hover:text-white text-sm font-medium tracking-tight transition-all duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
              >
                <Github size={15} aria-hidden="true" />
                <span>View Source</span>
              </a>
            </div>

            {/* Quiet Release Metadata */}
            <p className="mt-5 text-[11px] font-mono text-zinc-500 flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Published Dec 2026</span>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <span>APK 23.3 MB</span>
              <span className="text-zinc-700" aria-hidden="true">·</span>
              <span>MIT Open Source</span>
            </p>
          </div>

          {/* RIGHT COLUMN: Real Android App Preview Showcase */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div className="relative w-full">
              {/* Subtle ambient halo behind the tablet frame */}
              <div
                className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-tr from-cyan-500/18 via-sky-500/10 to-emerald-400/12 blur-2xl opacity-80"
                aria-hidden="true"
              />

              {/* Sleek Android Tablet Frame */}
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="relative rounded-[1.5rem] p-2.5 sm:p-3 bg-gradient-to-b from-zinc-800/80 to-zinc-950/95 border border-white/15 shadow-[0_28px_70px_-15px_rgba(0,0,0,0.85)]"
              >
                {/* Tablet top status bar detail */}
                <div className="flex items-center justify-between px-2 pb-2 text-[10px] font-mono text-zinc-400">
                  <div className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400/80" aria-hidden="true" />
                    <span className="text-zinc-300 font-medium">Omni Browser · Android</span>
                  </div>
                  <span className="text-zinc-500">v1.0.0</span>
                </div>

                {/* Official Screenshot Viewport */}
                <div className="relative aspect-[900/518] w-full rounded-[0.95rem] overflow-hidden bg-zinc-950 ring-1 ring-white/10">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentShot.id}
                      src={currentShot.src}
                      alt={currentShot.alt}
                      initial={{ opacity: 0, scale: 1.02 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full h-full object-cover object-top select-none"
                      loading="lazy"
                      draggable={false}
                    />
                  </AnimatePresence>
                </div>
              </motion.div>

              {/* View Switcher Below Frame */}
              <div className="mt-5 flex items-center justify-between gap-4 px-1">
                <span className="text-[11px] font-mono text-zinc-500 hidden sm:inline">
                  Actual v1.0.0 screenshots
                </span>

                <div
                  role="tablist"
                  aria-label="Omni Browser screenshot views"
                  className="inline-flex items-center gap-1 p-1 rounded-xl bg-white/[0.04] border border-white/10 mx-auto sm:mx-0"
                >
                  {SCREENSHOTS.map((shot) => {
                    const isActive = shot.id === activeShot;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveShot(shot.id)}
                        className={`relative px-3.5 py-1.5 rounded-lg text-xs font-mono font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                          isActive
                            ? "text-[#031016]"
                            : "text-zinc-400 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="omniShotIndicator"
                            transition={{ type: "spring", stiffness: 420, damping: 32 }}
                            className="absolute inset-0 rounded-lg bg-cyan-400"
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative z-10">{shot.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
