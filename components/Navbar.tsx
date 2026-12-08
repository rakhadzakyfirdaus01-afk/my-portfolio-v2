"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { natureAudio, detectActiveBiome } from "@/lib/natureAudio";

const NAV_LINKS = [
  { id: "tentang", label: "Tentang" },
  { id: "pendidikan", label: "Pendidikan" },
  { id: "proyek", label: "Proyek" },
  { id: "keahlian", label: "Keahlian" },
  { id: "kontak", label: "Kontak" },
];

export default function Navbar() {
  const [activeTab, setActiveTab] = useState("tentang");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [motionPaused, setMotionPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);

  const activeTabRef = useRef("tentang");
  const clickLockUntilRef = useRef(0);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    let ticking = false;

    const updateActiveSection = () => {
      if (performance.now() < clickLockUntilRef.current) return;

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        if (activeTabRef.current !== "kontak") {
          activeTabRef.current = "kontak";
          setActiveTab("kontak");
        }
        return;
      }

      const triggerY = 160;
      let currentSection = "tentang";

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          currentSection = link.id;
        }
      }

      if (activeTabRef.current !== currentSection) {
        activeTabRef.current = currentSection;
        setActiveTab(currentSection);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveSection();
          if (natureAudio.isPlaying()) {
            natureAudio.setBiome(detectActiveBiome());
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const cancelClickLock = () => {
      clickLockUntilRef.current = 0;
    };

    updateActiveSection();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", cancelClickLock, { passive: true });
    window.addEventListener("touchstart", cancelClickLock, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", cancelClickLock);
      window.removeEventListener("touchstart", cancelClickLock);
      natureAudio.stop();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    clickLockUntilRef.current = performance.now() + 1500;
    activeTabRef.current = id;
    setActiveTab(id);
    setMobileOpen(false);
  };

  const toggleSound = () => {
    if (soundEnabled) {
      natureAudio.stop();
      setSoundEnabled(false);
    } else {
      natureAudio.start(detectActiveBiome());
      setSoundEnabled(true);
    }
  };

  const toggleMotion = () => {
    const next = !motionPaused;
    setMotionPaused(next);
    if (next) {
      document.documentElement.dataset.motion = "paused";
    } else {
      delete document.documentElement.dataset.motion;
    }
    window.dispatchEvent(
      new CustomEvent("portfolio-motion-toggle", { detail: { paused: next } })
    );
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-[#cec3ae] bg-[#fbf4ea]/95">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6">
        <a
          href="#top"
          onClick={() => handleNavClick("tentang")}
          className="font-display inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-base font-bold tracking-tight text-[#231a14] hover:text-[#a64224] transition-colors"
        >
          Rakha D. Firdaus
        </a>

        <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-0.5 lg:gap-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeTab === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => handleNavClick(link.id)}
                aria-current={isActive ? "location" : undefined}
                className={`inline-flex min-h-[44px] items-center whitespace-nowrap px-2.5 lg:px-3 text-sm transition-colors border-b-2 ${
                  isActive
                    ? "border-[#a64224] font-semibold text-[#a64224]"
                    : "border-transparent font-medium text-[#54453b] hover:text-[#231a14] hover:border-[#cec3ae]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-pressed={soundEnabled}
            aria-label={soundEnabled ? "Matikan suara suasana alam" : "Nyalakan suara suasana alam"}
            title={soundEnabled ? "Matikan audio suasana alam" : "Nyalakan audio suasana alam (Udara, Darat, Laut)"}
            data-nature-audio={soundEnabled ? "on" : "off"}
            className={`inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition-colors ${
              soundEnabled
                ? "border-[#355331] bg-[#355331] text-white hover:bg-[#2a4327]"
                : "border-[#7a6d5e] bg-[#fffdf8] text-[#231a14] hover:bg-[#ede7d8] active:bg-[#e1d9c6]"
            }`}
          >
            {soundEnabled ? (
              <Volume2 size={14} aria-hidden="true" />
            ) : (
              <VolumeX size={14} aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{soundEnabled ? "Suara" : "Senyap"}</span>
          </button>

          <button
            type="button"
            onClick={toggleMotion}
            aria-pressed={motionPaused}
            aria-label={motionPaused ? "Jalankan animasi alam" : "Jeda animasi alam"}
            title={motionPaused ? "Jalankan animasi udara, darat, dan laut" : "Jeda animasi udara, darat, dan laut"}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#7a6d5e] bg-[#fffdf8] px-2.5 text-xs font-semibold text-[#231a14] transition-colors hover:bg-[#ede7d8] active:bg-[#e1d9c6]"
          >
            {motionPaused ? (
              <Play size={14} aria-hidden="true" />
            ) : (
              <Pause size={14} aria-hidden="true" />
            )}
            <span className="hidden lg:inline">{motionPaused ? "Gerak" : "Jeda"}</span>
          </button>

          <a
            href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda."
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex min-h-[44px] items-center rounded-lg bg-[#a64224] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#833219] active:bg-[#6d2914]"
          >
            WhatsApp
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="inline-flex md:hidden min-h-[44px] items-center gap-1.5 rounded-lg border border-[#7a6d5e] bg-[#fffdf8] px-3 text-xs font-semibold text-[#231a14] transition-colors hover:bg-[#ede7d8] active:bg-[#e1d9c6]"
          >
            {mobileOpen ? (
              <X size={16} aria-hidden="true" />
            ) : (
              <Menu size={16} aria-hidden="true" />
            )}
            <span>{mobileOpen ? "Tutup" : "Menu"}</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Navigasi mobile"
          className="md:hidden border-t border-[#cec3ae] bg-[#fbf4ea] px-4 py-3"
        >
          <ul className="space-y-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeTab === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={() => handleNavClick(link.id)}
                    aria-current={isActive ? "location" : undefined}
                    className={`flex min-h-[44px] items-center justify-between rounded-lg px-3.5 text-sm transition-colors ${
                      isActive
                        ? "bg-[#a64224] font-semibold text-white"
                        : "font-medium text-[#231a14] hover:bg-[#ede7d8]"
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && <span className="text-xs font-mono">Aktif</span>}
                  </a>
                </li>
              );
            })}
            <li className="pt-2 border-t border-[#cec3ae]">
              <a
                href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center rounded-lg bg-[#a64224] px-4 text-sm font-semibold text-white hover:bg-[#833219]"
              >
                Hubungi via WhatsApp
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
