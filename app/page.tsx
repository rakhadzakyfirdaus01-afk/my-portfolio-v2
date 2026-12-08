import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Folders from "@/components/Folders";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Clouds from "@/components/Clouds";
import SkyWildlife from "@/components/SkyWildlife";
import LandWildlife from "@/components/LandWildlife";
import OceanAtmosphere from "@/components/OceanAtmosphere";
import Megalodon from "@/components/Megalodon";
import BiomeIndicator from "@/components/BiomeIndicator";

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-screen bg-[#f6efe4] text-[#231a14] selection:bg-[#a64224] selection:text-white"
    >
      {/* Skip link aksesibilitas keyboard (R-32) */}
      <a
        href="#konten-utama"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-lg focus:bg-[#a64224] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Navigasi Utama & Penanda Zona Alam */}
      <Navbar />
      <BiomeIndicator />

      <main id="konten-utama" className="relative z-10 overflow-x-clip">
        {/* ============================================================
            ALAM 1: UDARA SENJA HANGAT (Langit, Awan Volumetris & Elang / Walet)
            ============================================================ */}
        <div className="relative bg-gradient-to-b from-[#f7e7d5] via-[#fbf3e8] to-[#f6efe4]">
          <Clouds />
          <SkyWildlife />
          <div className="relative z-10">
            <Hero />
            <About />
          </div>
        </div>

        {/* ============================================================
            TRANSISI UDARA -> DARAT: Perbukitan, Tanah, Batu & 4 Hewan Darat Realistis
            ============================================================ */}
        <LandWildlife />

        {/* ============================================================
            ALAM 2: DARATAN HANGAT (Pendidikan, Magang, Kategori & 5 Proyek)
            ============================================================ */}
        <div className="relative bg-gradient-to-b from-[#ede7d8] via-[#eae3d3] to-[#e4dfd0]">
          <Experience />
          <Folders />
          <Projects />
        </div>

        {/* ============================================================
            TRANSISI DARAT -> LAUT: Tebing Tanah, Pasir Pantai, Buih & Ombak Bergerak
            ============================================================ */}
        <div
          aria-hidden="true"
          className="relative -mb-px h-[132px] w-full overflow-hidden bg-[#e4dfd0] leading-none sm:h-[172px]"
        >
          {/* Lapisan Statis Daratan & Pasir Pantai Hangat */}
          <svg
            viewBox="0 0 1440 172"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full"
          >
            <defs>
              <linearGradient id="coastalSoil" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#cfc9b2" />
                <stop offset="100%" stopColor="#b8ad8f" />
              </linearGradient>
              <linearGradient id="coastalSand" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#e2cca7" />
                <stop offset="100%" stopColor="#c9ac7e" />
              </linearGradient>
            </defs>
            {/* Lereng Rumput & Tanah Pesisir */}
            <path
              d="M0 18 C 240 4, 480 42, 760 20 C 1020 2, 1240 36, 1440 16 L 1440 172 L 0 172 Z"
              fill="url(#coastalSoil)"
            />
            {/* Garis Pasir Pantai & Kerikil Pesisir */}
            <path
              d="M0 48 C 280 68, 560 24, 860 52 C 1110 74, 1300 38, 1440 50 L 1440 172 L 0 172 Z"
              fill="url(#coastalSand)"
            />
            <ellipse cx="260" cy="58" rx="18" ry="4" fill="#9c8663" opacity="0.45" />
            <ellipse cx="1140" cy="64" rx="22" ry="4.5" fill="#9c8663" opacity="0.4" />
          </svg>

          {/* Lapisan Ombak Dangkal & Buih Putih Bergerak Pelan */}
          <svg
            viewBox="0 0 1560 172"
            preserveAspectRatio="none"
            className="anim-wave-a absolute bottom-0 -left-[4%] h-full w-[108%]"
          >
            <defs>
              <linearGradient id="shallowSea" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#4c96a4" stopOpacity="0.88" />
                <stop offset="100%" stopColor="#1e6174" />
              </linearGradient>
            </defs>
            {/* Garis Buih Ombak Pesisir */}
            <path
              d="M0 80 C 260 60, 520 100, 820 74 C 1100 50, 1320 92, 1560 72 L 1560 88 C 1320 106, 1100 66, 820 88 C 520 112, 260 74, 0 92 Z"
              fill="#f0f7fa"
              fillOpacity="0.72"
            />
            {/* Air Laut Dangkal Jernih */}
            <path
              d="M0 86 C 260 66, 520 106, 820 80 C 1100 56, 1320 98, 1560 78 L 1560 172 L 0 172 Z"
              fill="url(#shallowSea)"
            />
          </svg>

          {/* Lapisan Ombak Menengah & Permukaan Laut Pelagis */}
          <svg
            viewBox="0 0 1560 172"
            preserveAspectRatio="none"
            className="anim-wave-b absolute bottom-0 -left-[4%] h-full w-[108%]"
          >
            <defs>
              <linearGradient id="midOceanWave" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#1a5368" />
                <stop offset="100%" stopColor="#103e52" />
              </linearGradient>
            </defs>
            <path
              d="M0 108 C 300 130, 580 86, 900 112 C 1160 132, 1360 94, 1560 108 L 1560 172 L 0 172 Z"
              fill="url(#midOceanWave)"
            />
            <path
              d="M0 128 C 280 112, 560 144, 880 124 C 1150 108, 1350 136, 1560 122 L 1560 172 L 0 172 Z"
              fill="#103e52"
            />
          </svg>
        </div>

        {/* ============================================================
            ALAM 3: LAUTAN DALAM (Sinar Bawah Air, Lumba-lumba, Penyu, Ubur-ubur, Ikan, Manta & Megalodon)
            ============================================================ */}
        <div className="ocean-zone relative bg-gradient-to-b from-[#103e52] via-[#0b2c3d] to-[#061822] text-[#edf5f8]">
          <OceanAtmosphere />
          <Megalodon />
          <Skills />
          <Contact />
        </div>
      </main>

      {/* Colophon Dasar Samudra */}
      <Footer />
    </div>
  );
}
