import { CSSProperties } from "react";

/**
 * Siluet Ikan Laut Pelagis Alami (Pure CSS GPU transform)
 */
function MinimalistFish({
  size = 48,
  accentColor = "#8cd4e8",
  swimSpeed = 0.8,
}: {
  size?: number;
  accentColor?: string;
  swimSpeed?: number;
}) {
  return (
    <div
      style={{
        width: size,
        height: (size * 26) / 58,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 62 28" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="fishBodyGrad" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#275c74" />
            <stop offset="48%" stopColor="#14374a" />
            <stop offset="100%" stopColor="#091d29" />
          </linearGradient>

          <linearGradient id="finGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentColor} stopOpacity="0.44" />
            <stop offset="100%" stopColor="#0e2c3d" stopOpacity="0.1" />
          </linearGradient>
        </defs>

        <g
          className="anim-fish-tail"
          style={{ "--swim-duration": `${swimSpeed}s` } as CSSProperties}
        >
          <path
            d="M 14 14 C 9 8, 2 5, 0 8 C 3 12, 5 14, 0 18 C 3 20, 9 19, 14 14 Z"
            fill="url(#finGrad)"
            stroke={accentColor}
            strokeWidth="0.6"
            strokeOpacity="0.52"
          />
          <path
            d="M 14 14 L 2 9 M 14 14 L 2 17"
            stroke={accentColor}
            strokeWidth="0.4"
            strokeOpacity="0.35"
            fill="none"
          />
        </g>

        <path
          d="M 32 8 C 26 4, 20 6, 18 9 C 24 9, 28 8.5, 32 8 Z"
          fill="url(#finGrad)"
          stroke={accentColor}
          strokeWidth="0.5"
          strokeOpacity="0.36"
        />
        <path
          d="M 38 18 C 33 22, 28 22, 26 19 C 30 18.5, 34 18, 38 18 Z"
          fill="url(#finGrad)"
          stroke={accentColor}
          strokeWidth="0.5"
          strokeOpacity="0.28"
        />

        <g>
          <path
            d="M 14 14 C 20 7, 36 6, 48 11 C 53 12.5, 58 14, 58 14 C 58 14, 53 16, 48 17.5 C 36 22, 20 21, 14 14 Z"
            fill="url(#fishBodyGrad)"
            stroke="#8cd4e8"
            strokeWidth="0.55"
            strokeOpacity="0.45"
          />
          <circle cx="51" cy="13" r="0.8" fill={accentColor} opacity="0.85" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Lumba-Lumba Hidung Botol (Bottlenose Dolphin) dengan kepakan ekor vertikal halus
 * Menghadap ke kiri (berenang dari kanan ke kiri lewat anim-dolphin-rtl)
 */
function BottlenoseDolphin({ size = 112 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: (size * 44) / 116,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 116 44" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="dolphinBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#3e7d96" />
            <stop offset="56%" stopColor="#1e4b60" />
            <stop offset="100%" stopColor="#72a7bc" />
          </linearGradient>
        </defs>

        {/* Ekor Horizontal / Fluke yang mengepak naik-turun */}
        <g className="anim-dolphin-fluke">
          <path
            d="M 92 22 C 100 18, 108 11, 114 10 C 111 16, 108 20, 102 22 C 108 24, 112 28, 114 33 C 108 32, 100 26, 92 22 Z"
            fill="#1b465a"
            stroke="#9cdbeb"
            strokeWidth="0.6"
            strokeOpacity="0.5"
          />
        </g>

        {/* Sirip Punggung Melengkung Khas Lumba-Lumba */}
        <path
          d="M 48 13 C 54 4, 62 3, 66 5 C 61 9, 60 13, 62 15 Z"
          fill="#225268"
          stroke="#9cdbeb"
          strokeWidth="0.55"
          strokeOpacity="0.45"
        />

        {/* Badan Hidrodinamis + Moncong Rostrum */}
        <path
          d="M 4 24 C 8 22, 14 21, 19 19 C 24 14, 36 11, 52 12 C 69 13, 83 18, 94 21.5 L 94 23 C 82 26, 66 29, 48 29 C 34 29, 23 27, 16 25.5 C 10 26, 5 26, 4 24 Z"
          fill="url(#dolphinBodyGrad)"
          stroke="#9cdbeb"
          strokeWidth="0.65"
          strokeOpacity="0.5"
        />

        {/* Perut Lebih Terang (Countershading Alami) */}
        <path
          d="M 18 25 C 32 28, 52 28, 72 25.5 C 54 26.2, 34 26.2, 18 25 Z"
          fill="#c4e6f2"
          fillOpacity="0.42"
        />

        {/* Sirip Dada */}
        <path
          d="M 38 25 C 42 32, 48 37, 54 38 C 51 32, 48 28, 46 25 Z"
          fill="#1b4457"
          stroke="#9cdbeb"
          strokeWidth="0.55"
          strokeOpacity="0.45"
        />

        {/* Mata */}
        <circle cx="21" cy="21" r="0.95" fill="#e2f5fb" opacity="0.88" />
      </svg>
    </div>
  );
}

/**
 * Penyu Hijau Laut Dalam (Green Sea Turtle dengan kayuhan sirip depan anggun)
 */
function GlidingSeaTurtle({ size = 82 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: (size * 42) / 76,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 76 42" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="turtleShellGrad" x1="20%" y1="0%" x2="80%" y2="100%">
            <stop offset="0%" stopColor="#427668" />
            <stop offset="55%" stopColor="#1f4944" />
            <stop offset="100%" stopColor="#0f282a" />
          </linearGradient>
          <linearGradient id="turtleSkinGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#528678" />
            <stop offset="100%" stopColor="#1b3a3a" />
          </linearGradient>
        </defs>

        <path
          d="M 18 22 C 11 24, 5 27, 4 29 C 10 29, 17 27, 22 24 Z"
          fill="url(#turtleSkinGrad)"
          stroke="#8cd4e8"
          strokeWidth="0.5"
          strokeOpacity="0.42"
        />
        <path
          d="M 46 19 C 52 10, 60 5, 64 5 C 60 11, 56 16, 51 20 Z"
          fill="#1b3a3a"
          stroke="#8cd4e8"
          strokeWidth="0.5"
          strokeOpacity="0.35"
        />
        <path
          d="M 52 18 C 58 16, 65 15, 70 17 C 72 19, 71 22, 67 23 C 62 24, 57 23, 52 22 Z"
          fill="url(#turtleSkinGrad)"
          stroke="#8cd4e8"
          strokeWidth="0.55"
          strokeOpacity="0.45"
        />
        <circle cx="67.5" cy="18.2" r="0.85" fill="#d5eef6" />
        <path
          d="M 16 21 C 20 11, 34 8, 46 11 C 52 13, 55 17, 54 22 C 48 26, 30 27, 16 21 Z"
          fill="url(#turtleShellGrad)"
          stroke="#8cd4e8"
          strokeWidth="0.65"
          strokeOpacity="0.5"
        />
        <path
          d="M 27 13 L 34 19 L 44 13 M 34 19 L 33 25 M 22 18 L 28 23"
          fill="none"
          stroke="#8cd4e8"
          strokeWidth="0.45"
          strokeOpacity="0.34"
        />
        <path
          className="anim-turtle-flipper"
          d="M 42 22 C 47 30, 56 37, 63 39 C 57 32, 53 26, 49 20 Z"
          fill="url(#turtleSkinGrad)"
          stroke="#8cd4e8"
          strokeWidth="0.65"
          strokeOpacity="0.5"
        />
      </svg>
    </div>
  );
}

/**
 * Ubur-Ubur Bulan Translusen (Moon Jellyfish) dengan kubah berdenyut halus
 */
function MoonJellyfish({ size = 44 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: size * 1.55,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 48 74" className="h-full w-full overflow-visible">
        <defs>
          <radialGradient id="jellyBellGrad" cx="50%" cy="35%" r="60%">
            <stop offset="0%" stopColor="#d9f3fa" stopOpacity="0.55" />
            <stop offset="65%" stopColor="#7dc8dc" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#357d96" stopOpacity="0.08" />
          </radialGradient>
        </defs>

        {/* Tentakel Halus Mengalir */}
        <g
          fill="none"
          stroke="#9bd8ea"
          strokeWidth="0.7"
          strokeOpacity="0.42"
          strokeLinecap="round"
        >
          <path d="M 14 27 C 11 38, 16 48, 12 62" />
          <path d="M 20 28 C 18 42, 24 52, 20 70" />
          <path d="M 28 28 C 31 42, 25 54, 29 69" />
          <path d="M 34 27 C 37 38, 32 48, 36 60" />
          <path d="M 24 28 C 23 39, 26 48, 24 64" strokeWidth="1" strokeOpacity="0.32" />
        </g>

        {/* Kubah / Bell Ubur-Ubur yang Berdenyut */}
        <g className="anim-jelly-bell">
          <path
            d="M 6 26 C 6 11, 14 4, 24 4 C 34 4, 42 11, 42 26 C 36 29, 30 27, 24 28 C 18 27, 12 29, 6 26 Z"
            fill="url(#jellyBellGrad)"
            stroke="#b5e5f3"
            strokeWidth="0.75"
            strokeOpacity="0.58"
          />
          {/* Pola Organ Dalam 4-Kelopak Khas Moon Jellyfish */}
          <ellipse cx="20" cy="17" rx="3.2" ry="2.2" fill="#e2f6fc" fillOpacity="0.28" />
          <ellipse cx="28" cy="17" rx="3.2" ry="2.2" fill="#e2f6fc" fillOpacity="0.28" />
        </g>
      </svg>
    </div>
  );
}

/**
 * Siluet Pari Manta Alami
 */
function MinimalistManta({ size = 80 }: { size?: number }) {
  return (
    <div
      style={{
        width: size,
        height: (size * 44) / 68,
      }}
      className="relative select-none pointer-events-none"
    >
      <svg viewBox="0 0 68 44" className="h-full w-full overflow-visible">
        <defs>
          <linearGradient id="mantaGrad" x1="100%" y1="50%" x2="0%" y2="50%">
            <stop offset="0%" stopColor="#1e4b62" />
            <stop offset="60%" stopColor="#102d3e" />
            <stop offset="100%" stopColor="#071722" />
          </linearGradient>
        </defs>

        <path
          d="M 18 22 C 10 22, 2 24, 0 26"
          stroke="#8cd4e8"
          strokeWidth="0.75"
          strokeOpacity="0.45"
          fill="none"
        />

        <path
          d="M 64 22 C 54 12, 38 4, 28 2 C 30 14, 24 20, 18 22 C 24 24, 30 30, 28 42 C 38 40, 54 32, 64 22 Z"
          fill="url(#mantaGrad)"
          stroke="#8cd4e8"
          strokeWidth="0.7"
          strokeOpacity="0.42"
          className="anim-manta-wing"
        />
      </svg>
    </div>
  );
}

/**
 * Gelembung Udara Naik Alami
 */
function RisingBubbles() {
  const bubbles = [
    { id: 1, left: "8%", size: 6, duration: 15, delay: 0 },
    { id: 2, left: "22%", size: 5, duration: 18, delay: -4 },
    { id: 3, left: "38%", size: 7, duration: 16, delay: -9 },
    { id: 4, left: "58%", size: 6, duration: 17, delay: -2 },
    { id: 5, left: "76%", size: 8, duration: 19, delay: -7 },
    { id: 6, left: "90%", size: 5, duration: 16, delay: -11 },
  ];

  return (
    <div className="hidden sm:block absolute inset-0 pointer-events-none overflow-hidden">
      {bubbles.map((b) => (
        <div
          key={b.id}
          className="anim-bubble-rise absolute rounded-full border border-[#b6d0de]/30 bg-[#edf5f8]/10"
          style={
            {
              left: b.left,
              bottom: "-20px",
              width: b.size,
              height: b.size,
              "--bubble-duration": `${b.duration}s`,
              animationDelay: `${b.delay}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/**
 * Alam Lautan Dalam:
 * - Riak cahaya permukaan (caustic) + berkas sinar matahari bawah laut
 * - Satwa laut beragam: Lumba-lumba, Penyu Hijau, 2 Ubur-ubur Bulan, Kawanan Ikan Pelagis, Pari Manta, & Gelembung
 * - Siluet terumbu karang & rumput laut bergoyang di dasar laut
 */
export default function OceanAtmosphere() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-90"
    >
      {/* Riak Cahaya Caustic di Bawah Permukaan Air Laut */}
      <div className="anim-caustic absolute top-0 left-[-6%] h-[110px] w-[112%] opacity-60">
        <svg viewBox="0 0 1440 110" preserveAspectRatio="none" className="h-full w-full">
          <defs>
            <linearGradient id="causticBand" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#9ce0f2" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#65bbd4" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#103e52" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 0 14 Q 90 36, 180 18 T 360 22 T 540 16 T 720 26 T 900 18 T 1080 24 T 1260 16 T 1440 22 L 1440 0 L 0 0 Z"
            fill="url(#causticBand)"
          />
          <path
            d="M 0 26 Q 120 48, 240 28 T 480 34 T 720 24 T 960 36 T 1200 26 T 1440 32 L 1440 0 L 0 0 Z"
            fill="url(#causticBand)"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Berkas Cahaya Matahari Bawah Laut Halus (Feathered Static SVG - Zero Blur Cost) */}
      <svg
        viewBox="0 0 1440 540"
        preserveAspectRatio="none"
        className="absolute top-0 left-0 h-[480px] w-full"
      >
        <defs>
          <linearGradient id="oceanSunSoft" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#d5ecf7" stopOpacity="0" />
            <stop offset="16%" stopColor="#d5ecf7" stopOpacity="0.08" />
            <stop offset="55%" stopColor="#8cd4e8" stopOpacity="0.035" />
            <stop offset="100%" stopColor="#0b2c3d" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="oceanSunCore" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#edf7fc" stopOpacity="0" />
            <stop offset="18%" stopColor="#d5ecf7" stopOpacity="0.055" />
            <stop offset="60%" stopColor="#8cd4e8" stopOpacity="0.02" />
            <stop offset="100%" stopColor="#0b2c3d" stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points="110,0 320,0 480,540 160,540" fill="url(#oceanSunSoft)" />
        <polygon points="450,0 660,0 840,540 520,540" fill="url(#oceanSunSoft)" />
        <polygon points="890,0 1120,0 1320,540 970,540" fill="url(#oceanSunSoft)" />
        <polygon points="165,0 265,0 390,540 230,540" fill="url(#oceanSunCore)" />
        <polygon points="510,0 605,0 745,540 590,540" fill="url(#oceanSunCore)" />
        <polygon points="955,0 1055,0 1215,540 1045,540" fill="url(#oceanSunCore)" />
      </svg>

      <RisingBubbles />

      {/* 1. Lumba-Lumba Hidung Botol Melintas di Lapisan Laut Atas yang Terang */}
      <div
        data-ocean-animal="dolphin"
        className="anim-dolphin-rtl absolute top-[11%] left-0 opacity-85"
        style={{ animationDelay: "-5s" }}
      >
        <BottlenoseDolphin size={114} />
      </div>

      {/* 2. Kawanan Ikan Pelagis Atas */}
      <div
        className="anim-fish-ltr absolute top-[20%] left-0"
        style={{ "--fish-duration": "24s" } as CSSProperties}
      >
        <MinimalistFish size={48} accentColor="#8cd4e8" swimSpeed={0.72} />
      </div>
      <div
        className="anim-fish-ltr absolute top-[25%] left-0"
        style={{ "--fish-duration": "26s", animationDelay: "-3.5s" } as CSSProperties}
      >
        <MinimalistFish size={38} accentColor="#a7dced" swimSpeed={0.68} />
      </div>
      <div
        className="hidden sm:block anim-fish-ltr absolute top-[22%] left-0 opacity-80"
        style={{ "--fish-duration": "25s", animationDelay: "-6s" } as CSSProperties}
      >
        <MinimalistFish size={32} accentColor="#7bc3d9" swimSpeed={0.62} />
      </div>

      {/* 3. Penyu Hijau Meluncur Tenang di Kedalaman Tengah */}
      <div
        data-ocean-animal="sea-turtle"
        className="anim-turtle-ltr absolute top-[41%] left-0 opacity-85"
        style={{ animationDelay: "-9s" }}
      >
        <GlidingSeaTurtle size={82} />
      </div>

      {/* 4. Ubur-Ubur Bulan Melayang di Kedalaman Menengah & Bawah */}
      <div
        data-ocean-animal="jellyfish"
        className="anim-jelly-float absolute top-[54%] left-[12%] opacity-75"
        style={{ animationDuration: "13s", animationDelay: "-2s" }}
      >
        <MoonJellyfish size={42} />
      </div>
      <div
        data-ocean-animal="jellyfish"
        className="hidden sm:block anim-jelly-float absolute top-[69%] right-[14%] opacity-65"
        style={{ animationDuration: "15s", animationDelay: "-7s" }}
      >
        <MoonJellyfish size={36} />
      </div>

      {/* 5. Kawanan Ikan Karang & Pelagis Bawah */}
      <div
        className="hidden sm:block anim-fish-ltr absolute top-[63%] left-0 opacity-75"
        style={{ "--fish-duration": "30s", animationDelay: "-10s" } as CSSProperties}
      >
        <MinimalistFish size={42} accentColor="#7bc3d9" swimSpeed={0.8} />
      </div>
      <div
        className="hidden sm:block anim-fish-rtl absolute top-[74%] left-0 opacity-75"
        style={{ "--fish-duration": "32s", animationDelay: "-14s" } as CSSProperties}
      >
        <div style={{ transform: "scaleX(-1)" }}>
          <MinimalistFish size={44} accentColor="#8cd4e8" swimSpeed={0.85} />
        </div>
      </div>
      <div
        className="hidden sm:block anim-fish-rtl absolute top-[78%] left-0 opacity-65"
        style={{ "--fish-duration": "34s", animationDelay: "-16.5s" } as CSSProperties}
      >
        <div style={{ transform: "scaleX(-1)" }}>
          <MinimalistFish size={34} accentColor="#a7dced" swimSpeed={0.75} />
        </div>
      </div>

      {/* 6. Pari Manta Laut Dalam */}
      <div
        data-ocean-animal="manta-ray"
        className="hidden sm:block anim-fish-ltr absolute top-[84%] left-0 opacity-55"
        style={{ "--fish-duration": "42s", animationDelay: "-18s" } as CSSProperties}
      >
        <MinimalistManta size={82} />
      </div>

      {/* Dasar Laut: Siluet Terumbu Karang & Rumput Laut Bergoyang (Halus di Belakang Footer) */}
      <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-[96px] opacity-65">
        <svg
          viewBox="0 0 1440 96"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-full w-full"
        >
          {/* Kontur Pasir & Batu Karang Dasar Laut */}
          <path
            d="M 0 96 L 0 74 C 160 62, 310 82, 480 72 C 660 60, 840 84, 1020 70 C 1180 58, 1320 76, 1440 66 L 1440 96 Z"
            fill="#04121a"
          />
          {/* Siluet Karang Bercabang Kiri */}
          <g fill="#071f2b">
            <path d="M 84 82 C 80 68, 74 58, 66 52 C 74 54, 80 60, 84 68 C 86 58, 92 48, 100 44 C 95 54, 92 64, 92 82 Z" />
            <path d="M 118 84 C 116 74, 110 66, 105 62 C 112 64, 118 70, 121 76 C 125 68, 131 62, 138 60 C 132 68, 128 76, 127 84 Z" />
            {/* Siluet Karang Bercabang Kanan */}
            <path d="M 1310 80 C 1306 66, 1298 56, 1290 50 C 1299 52, 1306 58, 1312 68 C 1315 56, 1322 46, 1332 42 C 1325 54, 1321 64, 1320 80 Z" />
            <path d="M 1354 82 C 1352 72, 1346 64, 1340 60 C 1348 62, 1355 68, 1358 74 C 1364 66, 1370 60, 1378 58 C 1370 66, 1365 74, 1364 82 Z" />
          </g>

          {/* Bintang Laut Alami di Pasir & Batu Karang Dasar Laut */}
          <g data-ocean-detail="starfish" opacity="0.82">
            {/* Bintang Laut Terakota Kiri */}
            <g transform="translate(212, 81) rotate(-14) scale(0.9)">
              <path
                d="M 0 -10 L 2.8 -3 L 10 -2.5 L 4.4 2 L 6.2 9.2 L 0 5 L -6.2 9.2 L -4.4 2 L -10 -2.5 L -2.8 -3 Z"
                fill="#a4543f"
                stroke="#d68b72"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="0" r="1.4" fill="#d99a84" opacity="0.65" />
            </g>
            {/* Bintang Laut Oker Hangat Kanan */}
            <g transform="translate(1238, 79) rotate(18) scale(0.82)">
              <path
                d="M 0 -10 L 2.8 -3 L 10 -2.5 L 4.4 2 L 6.2 9.2 L 0 5 L -6.2 9.2 L -4.4 2 L -10 -2.5 L -2.8 -3 Z"
                fill="#b47548"
                stroke="#e0ab7d"
                strokeWidth="0.6"
                strokeLinejoin="round"
              />
              <circle cx="0" cy="0" r="1.4" fill="#e6be98" opacity="0.65" />
            </g>
          </g>
        </svg>

        {/* Gelembung Mikro Naik dari Terumbu Karang */}
        <div
          data-ocean-detail="reef-bubbles"
          className="pointer-events-none absolute inset-0 overflow-visible"
        >
          {[
            { left: "7%", size: 4, duration: "6.4s", delay: "0s" },
            { left: "9%", size: 5, duration: "7.8s", delay: "-2.3s" },
            { left: "15%", size: 3.5, duration: "6.9s", delay: "-4.1s" },
            { left: "86%", size: 4.5, duration: "7.2s", delay: "-1.1s" },
            { left: "91%", size: 3.5, duration: "6.2s", delay: "-3.5s" },
            { left: "93%", size: 5, duration: "8.1s", delay: "-5.2s" },
          ].map((rb, idx) => (
            <span
              key={idx}
              className="anim-reef-bubble absolute bottom-5 rounded-full border border-[#a5ddef]/45 bg-[#d9f3fa]/20"
              style={
                {
                  left: rb.left,
                  width: rb.size,
                  height: rb.size,
                  "--reef-bubble-duration": rb.duration,
                  animationDelay: rb.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>

        {/* Rumput Laut (Kelp) Bergoyang Lembut Mengikuti Arus */}
        <div className="absolute bottom-0 left-0 right-0 flex justify-between px-6 sm:px-14">
          {[
            { h: 66, d: "7.2s", delay: "0s" },
            { h: 52, d: "8.4s", delay: "-2.1s" },
            { h: 58, d: "7.8s", delay: "-4.0s" },
            { h: 70, d: "6.8s", delay: "-1.5s" },
          ].map((k, idx) => (
            <svg
              key={idx}
              width="32"
              height={k.h}
              viewBox="0 0 32 70"
              className="anim-kelp-sway overflow-visible"
              style={{ "--kelp-duration": k.d, animationDelay: k.delay } as CSSProperties}
            >
              <path
                d="M 16 70 Q 10 52, 18 36 T 14 4 M 16 70 Q 24 54, 18 38 T 24 14"
                fill="none"
                stroke="#0c3446"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>
          ))}
        </div>
      </div>
    </div>
  );
}
