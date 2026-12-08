"use client";

import { useState } from "react";

const FOLDERS = [
  {
    id: "ecosystem",
    title: "Ekosistem Lintas Platform",
    count: "3 Aplikasi",
    description:
      "Serangkaian aplikasi pribadi yang berjalan terpadu di Web (Next.js), Desktop Windows (Electron), dan Android (Expo React Native).",
    items: [
      {
        name: "App Launcher",
        desc: "Pusat peluncur & pembaru otomatis aplikasi Windows/Android dengan Firebase Firestore.",
      },
      {
        name: "FindGadget",
        desc: "Pelacak perangkat dua arah laptop & HP dengan GPS, telemetri baterai, sirene, dan strobe.",
      },
      {
        name: "DeskControl",
        desc: "Kendali jarak jauh media, volume, power safety timer, serta pantauan CPU/RAM/Disk Windows.",
      },
    ],
  },
  {
    id: "web-ai",
    title: "Aplikasi Web dan AI",
    count: "2 Proyek",
    description:
      "Aplikasi web publik untuk klien dan ruang kerja asisten berbasis Google Gemini AI.",
    items: [
      {
        name: "PT DNA Client Experience Survey",
        desc: "Web survei kepuasan klien 5 tahap dan dashboard admin internal untuk PT DNA Jaya Group.",
      },
      {
        name: "DNA AI Platform",
        desc: "Workspace asisten Gemini AI, OCR/dokumen, generator prompt gambar, dan klien Electron Alt+Space.",
      },
    ],
  },
  {
    id: "cloud-data",
    title: "Database, Cloud, dan Pengujian",
    count: "3 Lapisan",
    description:
      "Infrastruktur penyimpanan data real-time, keamanan aturan akses, dan publikasi cloud otomatis.",
    items: [
      {
        name: "Firebase Firestore dan Supabase",
        desc: "Sinkronisasi real-time antar perangkat, aturan keamanan firestore.rules, dan PostgreSQL.",
      },
      {
        name: "Prisma ORM dan MySQL",
        desc: "Pemetaan data relasional untuk autentikasi dan riwayat aplikasi DNA AI Platform.",
      },
      {
        name: "Vercel dan Automated Testing",
        desc: "Publikasi web otomatis dan unit test modul native menggunakan node --test.",
      },
    ],
  },
];

export default function Folders() {
  const [activeId, setActiveId] = useState(FOLDERS[0].id);
  const activeFolder = FOLDERS.find((f) => f.id === activeId) ?? FOLDERS[0];

  return (
    <section className="border-t border-[#cec3ae] bg-[#e4dfd0]/60 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#355331]">
            03 / Kategori Kerja
          </p>
          <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#231a14] sm:text-4xl">
            Arsip Ekosistem dan Teknologi
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#4d4539]">
            Pilih kategori untuk melihat ringkasan aplikasi dan lapisan teknologi yang saya bangun.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <div
            className="min-w-0 space-y-2.5 lg:col-span-5"
            role="tablist"
            aria-label="Kategori portofolio"
          >
            {FOLDERS.map((folder, index) => {
              const isSelected = folder.id === activeId;
              return (
                <button
                  key={folder.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`folder-panel-${folder.id}`}
                  id={`folder-tab-${folder.id}`}
                  onClick={() => setActiveId(folder.id)}
                  className={`flex min-h-[56px] w-full items-center justify-between gap-3 rounded-xl border px-4 py-3.5 text-left transition-colors ${
                    isSelected
                      ? "border-[#355331] bg-[#355331] text-white"
                      : "border-[#cec3ae] bg-[#fffdf8] text-[#231a14] hover:border-[#736657] hover:bg-[#f6efe4]"
                  }`}
                >
                  <div className="flex items-baseline gap-3 min-w-0">
                    <span
                      className={`font-mono text-xs shrink-0 ${
                        isSelected ? "text-[#e4efe2]" : "text-[#4d4539]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span className="truncate text-sm font-bold">
                      {folder.title}
                    </span>
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-0.5 font-mono text-xs ${
                      isSelected
                        ? "bg-white/15 text-white"
                        : "bg-[#ede7d8] text-[#4d4539]"
                    }`}
                  >
                    {folder.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div
            id={`folder-panel-${activeFolder.id}`}
            role="tabpanel"
            aria-labelledby={`folder-tab-${activeFolder.id}`}
            className="min-w-0 rounded-xl border border-[#cec3ae] bg-[#fffdf8] p-5 sm:p-6 lg:col-span-7"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#ede7d8] pb-4">
              <h3 className="text-xl font-bold text-[#231a14]">
                {activeFolder.title}
              </h3>
              <span className="font-mono text-xs text-[#355331]">
                {activeFolder.count}
              </span>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[#4d4539]">
              {activeFolder.description}
            </p>

            <ol className="mt-5 divide-y divide-[#ede7d8] border-t border-[#ede7d8]">
              {activeFolder.items.map((item, i) => (
                <li
                  key={item.name}
                  className="grid gap-1 py-4 sm:grid-cols-12 sm:items-baseline sm:gap-4"
                >
                  <div className="flex items-baseline gap-2.5 sm:col-span-5">
                    <span className="font-mono text-xs font-semibold text-[#a64224]">
                      0{i + 1}
                    </span>
                    <span className="text-sm font-bold text-[#231a14]">
                      {item.name}
                    </span>
                  </div>
                  <p className="text-sm text-[#4d4539] sm:col-span-7">
                    {item.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
