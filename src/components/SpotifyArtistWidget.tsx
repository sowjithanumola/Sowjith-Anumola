/**
 * @file SpotifyArtistWidget.tsx
 * Floating Spotify Artist Profile widget for Sowjith Anumola.
 * Uses the real Spotify artist profile link, official artist avatar,
 * and optional legitimate Spotify embed iframe (zero fake playback).
 * Positioned bottom-left to avoid overlapping AudioPlayer or SoloBot on the right.
 */

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, ChevronUp, ChevronDown, Minus, Disc3 } from "lucide-react";

const SPOTIFY_ARTIST_URL = "https://open.spotify.com/artist/2NZbf8H2YDSf7zH9x4rO3x";
const SPOTIFY_EMBED_URL =
  "https://open.spotify.com/embed/artist/2NZbf8H2YDSf7zH9x4rO3x?utm_source=generator&theme=0";

function SpotifyLogo({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z" />
    </svg>
  );
}

export default function SpotifyArtistWidget() {
  // Desktop starts as sleek identity card; mobile starts collapsed as compact chip
  const [isMinimized, setIsMinimized] = useState(false);
  const [showEmbed, setShowEmbed] = useState(false);
  const [isMobileExpanded, setIsMobileExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);

  // Close expanded mobile card on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowEmbed(false);
        setIsMobileExpanded(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <aside
      aria-label="Spotify Artist Profile"
      className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 pointer-events-none select-none"
    >
      {/* Mobile Compact Floating Trigger (< sm) */}
      <div className="sm:hidden pointer-events-auto">
        <AnimatePresence mode="wait">
          {!isMobileExpanded ? (
            <motion.button
              key="mobile-chip"
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.92 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => setIsMobileExpanded(true)}
              className="group flex items-center gap-2.5 pl-1.5 pr-3.5 py-1.5 rounded-full bg-[#070d0a]/92 backdrop-blur-xl border border-emerald-500/30 shadow-[0_12px_32px_rgba(0,0,0,0.65),0_0_20px_rgba(29,185,84,0.14)] text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
              aria-expanded="false"
              aria-label="Open Sowjith Anumola Spotify Artist Profile"
            >
              <span className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 ring-1 ring-[#1DB954]/60 bg-zinc-900 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src="/spotify-artist.jpg"
                    alt="Sowjith Anumola on Spotify"
                    className="w-full h-full object-cover object-top"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <Disc3 size={16} className="text-[#1DB954]" />
                )}
              </span>
              <span className="flex items-center gap-1.5 text-xs font-medium tracking-tight">
                <SpotifyLogo className="w-3.5 h-3.5 text-[#1DB954] shrink-0" />
                <span className="text-zinc-100 whitespace-nowrap">Spotify</span>
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="mobile-card"
              initial={{ opacity: 0, y: 16, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.95 }}
              transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="w-[calc(100vw-2rem)] max-w-[320px] rounded-2xl bg-[#070d0a]/96 backdrop-blur-2xl border border-emerald-500/25 shadow-[0_24px_60px_rgba(0,0,0,0.85),0_0_32px_rgba(29,185,84,0.16)] overflow-hidden"
            >
              {/* Subtle emerald top hairline glow */}
              <div
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#1DB954]/60 to-transparent"
                aria-hidden="true"
              />
              <div className="p-3.5">
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 ring-1 ring-emerald-400/35 bg-zinc-900 flex items-center justify-center">
                    {!imgError ? (
                      <img
                        src="/spotify-artist.jpg"
                        alt="Sowjith Anumola"
                        className="w-full h-full object-cover object-top"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <Disc3 size={22} className="text-[#1DB954]" />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-emerald-400/90">
                      <SpotifyLogo className="w-3 h-3 text-[#1DB954] shrink-0" />
                      <span>Spotify Artist</span>
                    </div>
                    <p className="text-sm font-bold text-white truncate tracking-tight mt-0.5">
                      Sowjith Anumola
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setShowEmbed(false);
                      setIsMobileExpanded(false);
                    }}
                    className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
                    aria-label="Minimize Spotify card"
                  >
                    <Minus size={15} />
                  </button>
                </div>

                {/* Official Spotify Embed Toggle */}
                <AnimatePresence initial={false}>
                  {showEmbed && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3">
                        <iframe
                          title="Spotify Artist Embed: Sowjith Anumola"
                          src={SPOTIFY_EMBED_URL}
                          width="100%"
                          height="152"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="rounded-xl border border-white/10 bg-[#121212]"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="mt-3 flex items-center gap-2">
                  <a
                    href={SPOTIFY_ARTIST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1DB954] hover:bg-[#1ed760] text-black text-xs font-bold tracking-tight transition-all active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <SpotifyLogo className="w-3.5 h-3.5 shrink-0" />
                    <span>Listen on Spotify</span>
                    <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowEmbed((prev) => !prev)}
                    className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-zinc-200 border border-white/10 text-xs font-mono transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
                    aria-expanded={showEmbed}
                    aria-label={showEmbed ? "Hide Spotify preview" : "Open Spotify preview"}
                  >
                    {showEmbed ? <ChevronDown size={14} /> : <ChevronUp size={14} />}
                    <span>{showEmbed ? "Hide" : "Embed"}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Desktop & Tablet Floating Artist Identity Card (sm+) */}
      <div className="hidden sm:block pointer-events-auto">
        <AnimatePresence mode="wait">
          {isMinimized ? (
            <motion.button
              key="desktop-minimized"
              type="button"
              initial={{ opacity: 0, scale: 0.88, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ scale: 1.05, y: -2 }}
              onClick={() => setIsMinimized(false)}
              title="Open Sowjith Anumola on Spotify"
              aria-label="Open Spotify Artist Profile"
              className="group relative flex items-center gap-2.5 pl-1.5 pr-4 py-1.5 rounded-full bg-[#070d0a]/92 backdrop-blur-xl border border-emerald-500/30 hover:border-[#1DB954]/70 shadow-[0_14px_38px_rgba(0,0,0,0.65),0_0_24px_rgba(29,185,84,0.12)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
            >
              <span className="relative w-8 h-8 rounded-full overflow-hidden shrink-0 ring-1 ring-[#1DB954]/60 bg-zinc-900 flex items-center justify-center">
                {!imgError ? (
                  <img
                    src="/spotify-artist.jpg"
                    alt="Sowjith Anumola"
                    className="w-full h-full object-cover object-top"
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <Disc3 size={16} className="text-[#1DB954]" />
                )}
              </span>
              <SpotifyLogo className="w-4 h-4 text-[#1DB954] shrink-0 group-hover:scale-110 transition-transform" />
              <span className="text-xs font-semibold text-zinc-100 tracking-tight whitespace-nowrap">
                Spotify
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="desktop-card"
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative rounded-2xl bg-[#070d0a]/92 backdrop-blur-2xl border border-emerald-500/20 hover:border-emerald-400/40 shadow-[0_20px_55px_rgba(0,0,0,0.72),0_0_32px_rgba(29,185,84,0.1)] transition-[width,border-color,box-shadow] duration-300 overflow-hidden ${
                showEmbed ? "w-[324px]" : "w-[272px]"
              }`}
            >
              {/* Soft emerald top ambient sheen */}
              <div
                className="pointer-events-none absolute -top-12 -left-12 w-36 h-36 rounded-full bg-[#1DB954]/14 blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
                aria-hidden="true"
              />
              <div
                className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#1DB954]/55 to-transparent"
                aria-hidden="true"
              />

              <div className="relative z-10 p-3.5">
                {/* Identity Row */}
                <div className="flex items-center gap-3">
                  <a
                    href={SPOTIFY_ARTIST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="relative w-12 h-12 rounded-xl overflow-hidden shrink-0 ring-1 ring-white/15 group-hover:ring-[#1DB954]/60 transition-all bg-zinc-900 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
                    aria-label="Open Sowjith Anumola on Spotify"
                  >
                    {!imgError ? (
                      <img
                        src="/spotify-artist.jpg"
                        alt="Sowjith Anumola — Spotify Artist"
                        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                        onError={() => setImgError(true)}
                      />
                    ) : (
                      <Disc3 size={22} className="text-[#1DB954]" />
                    )}
                  </a>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-[0.14em] text-emerald-400/90">
                      <SpotifyLogo className="w-3 h-3 text-[#1DB954] shrink-0" />
                      <span className="truncate">Spotify Artist</span>
                    </div>
                    <a
                      href={SPOTIFY_ARTIST_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block text-[14px] font-bold text-white hover:text-emerald-300 truncate tracking-tight mt-0.5 transition-colors focus-visible:outline-none focus-visible:underline"
                    >
                      Sowjith Anumola
                    </a>
                    <p className="text-[11px] font-mono text-zinc-400 truncate leading-tight">
                      Official artist profile
                    </p>
                  </div>

                  {/* Minimize button */}
                  <button
                    type="button"
                    onClick={() => {
                      setShowEmbed(false);
                      setIsMinimized(true);
                    }}
                    title="Minimize widget"
                    aria-label="Minimize Spotify Artist widget"
                    className="self-start p-1 rounded-lg text-zinc-500 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
                  >
                    <Minus size={14} />
                  </button>
                </div>

                {/* Expandable Official Spotify Embed */}
                <AnimatePresence initial={false}>
                  {showEmbed && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pt-3">
                        <iframe
                          title="Spotify Embed: Sowjith Anumola"
                          src={SPOTIFY_EMBED_URL}
                          width="100%"
                          height="152"
                          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                          loading="lazy"
                          className="rounded-xl border border-white/10 bg-[#121212]"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Actions Row */}
                <div className="mt-3 pt-3 border-t border-white/[0.07] flex items-center gap-2">
                  <a
                    href={SPOTIFY_ARTIST_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#1DB954] hover:bg-[#1ed760] text-black text-[12px] font-bold tracking-tight transition-all duration-200 hover:shadow-[0_0_20px_rgba(29,185,84,0.4)] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                  >
                    <SpotifyLogo className="w-3.5 h-3.5 shrink-0" />
                    <span>Listen on Spotify</span>
                    <ExternalLink size={12} className="shrink-0" aria-hidden="true" />
                  </a>

                  <button
                    type="button"
                    onClick={() => setShowEmbed((prev) => !prev)}
                    title={showEmbed ? "Hide Spotify preview" : "Preview official Spotify embed"}
                    aria-expanded={showEmbed}
                    aria-label={showEmbed ? "Hide Spotify embed" : "Show Spotify embed"}
                    className="inline-flex items-center justify-center p-2 rounded-xl bg-white/[0.05] hover:bg-white/[0.11] text-zinc-300 hover:text-white border border-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
                  >
                    {showEmbed ? <ChevronDown size={15} /> : <ChevronUp size={15} />}
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </aside>
  );
}
