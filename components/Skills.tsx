"use client";

import { useEffect, useState } from "react";

const SKILL_GROUPS = [
  {
    category: "Web dan Frontend",
    description:
      "Membangun antarmuka responsif, cepat diakses, dan terstruktur dari HTML/JS murni hingga Next.js.",
    skills: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "HTML5 & CSS3", "JavaScript"],
  },
  {
    category: "Desktop dan Mobile",
    description:
      "Mengembangkan aplikasi pendamping Windows dengan System Tray & installer serta aplikasi Android.",
    skills: ["Electron 35", "Expo React Native", "Windows Bridge", "NSIS Installer"],
  },
  {
    category: "Backend, Cloud, dan AI",
    description:
      "Sinkronisasi real-time lintas perangkat, basis data relasional, autentikasi, dan integrasi Gemini AI.",
    skills: ["Firebase Firestore", "Supabase PostgreSQL", "Google Gemini API", "Prisma ORM", "Node.js", "MySQL"],
  },
  {
    category: "Alat dan Pengujian",
    description:
      "Kontrol versi, pengujian modul otomatis, dan publikasi aplikasi ke cloud.",
    skills: ["Git & GitHub", "Vercel Deployment", "Node Test Runner", "UI/UX Refinement"],
  },
];

export default function Skills() {
  const [eatenCount, setEatenCount] = useState(0);

  useEffect(() => {
    const onAte = (ev: Event) => {
      const customEv = ev as CustomEvent<{ count?: number }>;
      if (typeof customEv.detail?.count === "number") {
        setEatenCount(customEv.detail.count);
      }
    };
    window.addEventListener("megalodon-ate", onAte);
    return () => window.removeEventListener("megalodon-ate", onAte);
  }, []);

  const feedMegalodon = (text?: string, clientX?: number, clientY?: number) => {
    window.dispatchEvent(
      new CustomEvent("megalodon-feed", { detail: { text, clientX, clientY } })
    );
  };

  return (
    <section
      id="keahlian"
      className="relative z-10 scroll-mt-20 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-[#8cd4e8]">
              05 / Keahlian
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#edf5f8] sm:text-4xl">
              Teknologi dan Keahlian
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#b6d0de]">
              Stack nyata yang saya gunakan pada proyek web, klien desktop Electron, aplikasi Android, dan database cloud. Klik label keahlian atau area laut untuk memberi makan Megalodon.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={(e) => feedMegalodon(undefined, e.clientX, e.clientY)}
                className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#5890aa] bg-[#113748] px-4 py-2 text-xs font-semibold text-[#edf5f8] transition-colors hover:border-[#8cd4e8] hover:bg-[#194a60] active:bg-[#0c2e3d]"
                title="Klik tombol atau klik area laut untuk memberi makan huruf kecil ke Megalodon"
              >
                <svg
                  width="16"
                  height="14"
                  viewBox="0 0 18 14"
                  fill="none"
                  aria-hidden="true"
                  className="text-[#8cd4e8]"
                >
                  <path
                    d="M2 13 C 4 6, 9 2, 13 1 C 12 6, 13 10, 16 13 Z"
                    fill="currentColor"
                  />
                </svg>
                <span>Beri Makan Megalodon</span>
                <span className="rounded bg-[#061822] px-2 py-0.5 font-mono text-xs text-[#8cd4e8]">
                  {eatenCount}
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#245268] border-y border-[#245268]">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="py-6 first:pt-2">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h3 className="text-lg font-bold text-[#edf5f8]">
                    {group.category}
                  </h3>
                  <span className="font-mono text-xs text-[#b6d0de]">
                    {group.skills.length} item
                  </span>
                </div>

                <p className="mt-1.5 text-sm text-[#b6d0de]">
                  {group.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <button
                      type="button"
                      key={skill}
                      onClick={(e) => feedMegalodon(skill, e.clientX, e.clientY)}
                      onMouseEnter={(e) => feedMegalodon(skill, e.clientX, e.clientY)}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[#5890aa] bg-[#113748] px-3.5 py-2 text-xs font-medium text-[#edf5f8] transition-colors hover:border-[#8cd4e8] hover:bg-[#194a60] hover:text-[#8cd4e8] active:bg-[#061822]"
                      title={`Lempar huruf dari ${skill} untuk Megalodon`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
