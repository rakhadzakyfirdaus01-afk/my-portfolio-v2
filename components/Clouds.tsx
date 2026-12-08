/**
 * Awan Golden-Hour Berlapis & Cirrus Tinggi (Volumetric Cumulus + High Cirrus)
 * Menggunakan beberapa lapisan siluet & gradien cahaya matahari atas + bayangan dasar kondensasi.
 * Pure CSS GPU transform tanpa filter blur berat.
 */
export default function Clouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-14 left-0 right-0 z-0 h-[580px] overflow-hidden"
    >
      {/* Lapisan Cirrus Tinggi Halus (Sangat Jauh & Lambat) */}
      <div
        className="anim-cloud-ltr absolute top-3 left-[-20%] w-[420px] sm:w-[760px] opacity-55"
        style={{ animationDuration: "118s", animationDelay: "-16s" }}
      >
        <svg viewBox="0 0 640 80" className="h-auto w-full">
          <defs>
            <linearGradient id="cirrusWarm1" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#fffdf9" stopOpacity="0" />
              <stop offset="30%" stopColor="#fffcf5" stopOpacity="0.85" />
              <stop offset="70%" stopColor="#f9e6d2" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#f4d8be" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 18 44 C 120 34, 240 24, 380 30 C 480 34, 560 22, 622 28 C 560 40, 460 44, 340 42 C 220 40, 110 50, 18 44 Z"
            fill="url(#cirrusWarm1)"
          />
          <path
            d="M 96 60 C 210 52, 340 48, 490 54 C 540 56, 585 50, 610 52 C 550 62, 440 66, 310 62 C 200 60, 140 65, 96 60 Z"
            fill="url(#cirrusWarm1)"
            opacity="0.7"
          />
        </svg>
      </div>

      {/* Cirrus Kedua (Arah Berlawanan, Desktop) */}
      <div
        className="hidden sm:block anim-cloud-rtl absolute top-14 right-[-18%] w-[620px] opacity-45"
        style={{ animationDuration: "132s", animationDelay: "-42s" }}
      >
        <svg viewBox="0 0 540 68" className="h-auto w-full">
          <defs>
            <linearGradient id="cirrusWarm2" x1="100%" y1="0%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#fffdf9" stopOpacity="0" />
              <stop offset="35%" stopColor="#fffaf2" stopOpacity="0.8" />
              <stop offset="75%" stopColor="#f6dfca" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#f0d2b6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 24 38 C 140 22, 290 26, 420 20 C 470 18, 505 24, 524 28 C 460 36, 360 38, 250 38 C 150 38, 82 44, 24 38 Z"
            fill="url(#cirrusWarm2)"
          />
        </svg>
      </div>

      {/* Awan Cumulus Utama Volumetrik (Kiri ke Kanan) */}
      <div
        className="anim-cloud-ltr absolute top-8 left-[-24%] w-[400px] sm:w-[740px] opacity-95"
        style={{ animationDuration: "72s" }}
      >
        <svg viewBox="0 0 520 190" className="h-auto w-full">
          <defs>
            {/* Mahkota awan terkena cahaya matahari senja langsung */}
            <linearGradient id="cumulusCrown1" x1="20%" y1="0%" x2="30%" y2="100%">
              <stop offset="0%" stopColor="#fffefb" stopOpacity="0.98" />
              <stop offset="55%" stopColor="#fdf0e2" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#efd5bc" stopOpacity="0.4" />
            </linearGradient>
            {/* Tubuh tengah awan yang lembut */}
            <linearGradient id="cumulusMid1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fcf2e7" stopOpacity="0.92" />
              <stop offset="68%" stopColor="#edd1b7" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#dfbda0" stopOpacity="0.1" />
            </linearGradient>
            {/* Dasar kondensasi awan yang lebih datar dan teduh */}
            <linearGradient id="cumulusBase1" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#dfc0a5" stopOpacity="0.58" />
              <stop offset="70%" stopColor="#d2b093" stopOpacity="0.32" />
              <stop offset="100%" stopColor="#d2b093" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Lapisan Belakang (Puncak Awan Jauh) */}
          <path
            d="M 118 128 C 102 100, 122 66, 158 66 C 174 34, 224 20, 266 42 C 296 18, 354 22, 378 58 C 412 56, 444 80, 442 114 L 442 138 L 118 138 Z"
            fill="url(#cumulusCrown1)"
          />

          {/* Lapisan Tengah Volumetrik (Gumpalan Asimetris) */}
          <path
            d="M 62 146 C 32 144, 14 126, 20 104 C 24 84, 48 72, 72 78 C 86 52, 124 42, 158 56 C 186 30, 240 28, 276 52 C 306 36, 354 44, 376 74 C 408 68, 452 84, 464 112 C 482 116, 496 128, 492 142 C 488 152, 468 156, 438 156 L 86 156 C 72 156, 66 152, 62 146 Z"
            fill="url(#cumulusMid1)"
          />

          {/* Sorotan Cahaya Matahari di Tepi Atas Kiri Gumpalan */}
          <path
            d="M 164 58 C 188 34, 236 32, 270 52 C 242 46, 200 46, 164 58 Z M 286 52 C 314 38, 352 46, 372 72 C 348 56, 316 52, 286 52 Z"
            fill="#ffffff"
            opacity="0.62"
          />

          {/* Dasar Kondensasi Datar & Teduh */}
          <path
            d="M 52 146 C 90 132, 160 128, 250 130 C 340 132, 425 130, 484 142 C 470 160, 410 166, 286 166 C 165 166, 86 162, 52 146 Z"
            fill="url(#cumulusBase1)"
          />
        </svg>
      </div>

      {/* Awan Cumulus Menengah (Desktop, Kiri ke Kanan) */}
      <div
        className="hidden sm:block anim-cloud-ltr absolute top-40 left-[-26%] w-[600px] opacity-85"
        style={{ animationDuration: "90s", animationDelay: "-28s" }}
      >
        <svg viewBox="0 0 460 155" className="h-auto w-full">
          <defs>
            <linearGradient id="cumulusCrown2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fffdf9" stopOpacity="0.94" />
              <stop offset="65%" stopColor="#f8e3ce" stopOpacity="0.72" />
              <stop offset="100%" stopColor="#ebd0b5" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="cumulusBase2" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d9ba9f" stopOpacity="0.46" />
              <stop offset="100%" stopColor="#d9ba9f" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 58 118 C 30 116, 12 102, 16 84 C 20 66, 44 56, 66 62 C 84 36, 126 24, 162 40 C 194 18, 250 20, 282 44 C 314 28, 362 38, 384 68 C 414 66, 444 84, 444 106 C 444 122, 418 128, 382 128 L 86 128 C 72 128, 64 124, 58 118 Z"
            fill="url(#cumulusCrown2)"
          />
          <path
            d="M 164 42 C 196 22, 246 24, 276 44 C 244 36, 200 36, 164 42 Z"
            fill="#ffffff"
            opacity="0.52"
          />
          <path
            d="M 48 118 C 110 106, 210 104, 315 106 C 378 108, 418 110, 438 116 C 420 132, 355 138, 245 138 C 145 138, 78 132, 48 118 Z"
            fill="url(#cumulusBase2)"
          />
        </svg>
      </div>

      {/* Awan Cumulus Kanan ke Kiri (Desktop, Lapisan Dalam) */}
      <div
        className="hidden sm:block anim-cloud-rtl absolute top-24 right-[-24%] w-[540px] opacity-80"
        style={{ animationDuration: "98s", animationDelay: "-12s" }}
      >
        <svg viewBox="0 0 420 145" className="h-auto w-full">
          <defs>
            <linearGradient id="cumulusCrown3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fffefb" stopOpacity="0.92" />
              <stop offset="60%" stopColor="#f9e6d2" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#ebd0b5" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="cumulusBase3" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#d8b99e" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#d8b99e" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M 46 112 C 20 110, 8 96, 12 80 C 16 64, 38 56, 56 60 C 74 36, 112 24, 146 38 C 174 18, 224 18, 254 40 C 284 26, 328 34, 348 62 C 376 60, 404 76, 404 98 C 404 114, 380 118, 348 118 L 72 118 C 58 118, 52 116, 46 112 Z"
            fill="url(#cumulusCrown3)"
          />
          <path
            d="M 40 110 C 102 98, 200 98, 294 100 C 350 102, 384 104, 398 110 C 378 124, 318 128, 220 128 C 125 128, 66 122, 40 110 Z"
            fill="url(#cumulusBase3)"
          />
        </svg>
      </div>
    </div>
  );
}
