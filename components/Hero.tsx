import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-transparent pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium text-[#54453b]">
            Sidoarjo, Jawa Timur &middot; Siswa RPL SMK Antartika 2 Sidoarjo
          </p>

          <h1 className="font-display mt-4 text-4xl font-semibold tracking-tight text-[#231a14] leading-[1.08] sm:text-6xl lg:text-[4.25rem]">
            Rakha Dzaky Firdaus
          </h1>

          <p className="mt-3 text-lg font-semibold text-[#a64224] sm:text-xl">
            Fullstack &amp; Cross-Platform Developer
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#54453b]">
            Saya membangun aplikasi yang berjalan di Web, Desktop Windows (Electron), dan Android (Expo React Native). Mulai dari web survei klien dan platform Gemini AI hingga ekosistem App Launcher, FindGadget, dan DeskControl.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
            <Link
              href="#proyek"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#a64224] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#833219] active:bg-[#6d2914]"
            >
              Lihat 5 Proyek
            </Link>

            <a
              href="/Portofolio_Rakha_Dzaky_Firdaus_V2.pdf"
              download="Portofolio_Rakha_Dzaky_Firdaus_V2.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#a64224] bg-[#fffdf8] px-5 py-2.5 text-sm font-semibold text-[#a64224] transition-colors hover:bg-[#f6efe4] active:bg-[#ede7d8]"
            >
              Unduh Portofolio (PDF)
            </a>

            <a
              href="/CV_Rakha_Dzaky_Firdaus.pdf"
              download="CV_Rakha_Dzaky_Firdaus.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#7a6d5e] bg-[#fffdf8] px-5 py-2.5 text-sm font-semibold text-[#231a14] transition-colors hover:bg-[#ede7d8] active:bg-[#e1d9c6]"
            >
              Unduh CV (PDF)
            </a>

            <a
              href="https://wa.me/6281228358630?text=Halo%20Rakha,%20saya%20melihat%20portofolio%20Anda%20dan%20tertarik%20untuk%20berdiskusi."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center px-2 text-sm font-semibold text-[#a64224] underline decoration-[#7a6d5e] underline-offset-4 transition-colors hover:text-[#833219] hover:decoration-[#833219]"
            >
              Hubungi via WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
