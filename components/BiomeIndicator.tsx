"use client";

import { useEffect, useState } from "react";
import { BiomeId, detectActiveBiome, natureAudio } from "@/lib/natureAudio";

const BIOMES: Array<{
  id: BiomeId;
  label: string;
  elevation: string;
  targetId: string;
}> = [
  { id: "udara", label: "Udara", elevation: "+1.200m", targetId: "tentang" },
  { id: "darat", label: "Darat", elevation: "Sabana", targetId: "pendidikan" },
  { id: "laut", label: "Laut", elevation: "-40m", targetId: "keahlian" },
];

/**
 * Penanda Zona Alam & Ketinggian minimalis di tepi kanan layar desktop.
 * Otomatis berubah saat pengguna menggulir dari Udara -> Darat -> Laut dan dapat diklik untuk melompat cepat.
 */
export default function BiomeIndicator() {
  const [activeBiome, setActiveBiome] = useState<BiomeId>("udara");

  useEffect(() => {
    let ticking = false;

    const syncBiome = () => {
      const next = detectActiveBiome();
      setActiveBiome((prev) => (prev === next ? prev : next));
      if (natureAudio.isPlaying()) {
        natureAudio.setBiome(next);
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        syncBiome();
        ticking = false;
      });
    };

    syncBiome();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const isOcean = activeBiome === "laut";

  const jumpToBiome = (biome: (typeof BIOMES)[number]) => {
    setActiveBiome(biome.id);
    if (natureAudio.isPlaying()) {
      natureAudio.setBiome(biome.id);
    }
    const el = document.getElementById(biome.targetId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <aside
      aria-label="Penanda zona alam"
      data-biome-indicator={activeBiome}
      className={`fixed top-1/2 right-4 z-40 hidden -translate-y-1/2 flex-col gap-1 rounded-xl border p-1.5 transition-colors duration-300 xl:flex ${
        isOcean
          ? "border-[#2a5c73] bg-[#0a2634]/95 text-[#edf5f8]"
          : "border-[#cec3ae] bg-[#fffdf8]/95 text-[#231a14]"
      }`}
    >
      {BIOMES.map((biome) => {
        const isActive = activeBiome === biome.id;
        const activeDot =
          biome.id === "udara"
            ? "bg-[#a64224]"
            : biome.id === "darat"
              ? "bg-[#355331]"
              : "bg-[#65bbd4]";

        return (
          <button
            key={biome.id}
            type="button"
            onClick={() => jumpToBiome(biome)}
            aria-current={isActive ? "step" : undefined}
            title={`Lompat ke zona ${biome.label} (${biome.elevation})`}
            className={`group flex min-h-[44px] items-center justify-between gap-3 rounded-lg px-2.5 py-1.5 text-left transition-colors ${
              isActive
                ? isOcean
                  ? "bg-[#14445a] text-[#edf5f8]"
                  : "bg-[#ede7d8] text-[#231a14]"
                : isOcean
                  ? "text-[#b6d0de] hover:bg-[#10384b] hover:text-[#edf5f8]"
                  : "text-[#4d4539] hover:bg-[#f6efe4] hover:text-[#231a14]"
            }`}
          >
            <div className="flex flex-col leading-tight">
              <span className="text-[11px] font-semibold">{biome.label}</span>
              <span
                className={`font-mono text-[10px] ${
                  isOcean ? "text-[#b6d0de]" : "text-[#5a5042]"
                }`}
              >
                {biome.elevation}
              </span>
            </div>
            <span
              aria-hidden="true"
              className={`h-2 w-2 shrink-0 rounded-full transition-transform ${
                isActive
                  ? `${activeDot} scale-110`
                  : isOcean
                    ? "bg-[#3b6e84]"
                    : "bg-[#c6baa4]"
              }`}
            />
          </button>
        );
      })}
    </aside>
  );
}
