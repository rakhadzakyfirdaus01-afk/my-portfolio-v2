import Link from "next/link";

export default function About() {
  return (
    <section
      id="tentang"
      className="relative scroll-mt-20 border-t border-[#cec3ae] bg-transparent py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Potret Formal Rakha dalam Bingkai Kertas Hangat */}
          <div className="mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:col-span-5 lg:mx-0">
            <figure className="rounded-xl border border-[#cec3ae] bg-[#fffdf8] p-3">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-lg bg-[#ede7d8]">
                <img
                  src="/rakha.jpg"
                  alt="Foto formal Rakha Dzaky Firdaus"
                  width={480}
                  height={640}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-2 px-1">
                <span className="text-sm font-bold text-[#231a14]">
                  Rakha Dzaky Firdaus
                </span>
                <span className="font-mono text-xs text-[#54453b]">
                  RPL &middot; Sidoarjo
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Narasi & Bidang Fokus */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium text-[#a64224]">
              01 / Tentang
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold tracking-tight text-[#231a14] sm:text-4xl">
              Halo, saya Rakha.
            </h2>

            <div className="mt-5 space-y-4 text-sm sm:text-base leading-relaxed text-[#54453b]">
              <p>
                Saya siswa jurusan Rekayasa Perangkat Lunak (RPL) di SMK Antartika 2 Sidoarjo yang senang membangun perangkat lunak nyata lintas perangkat, mulai dari aplikasi web hingga klien desktop Windows dan pendamping Android.
              </p>
              <p>
                Selain menyelesaikan magang di PT DNA Jaya Group untuk web survei klien dan dashboard admin berbasis Supabase, saya merancang ekosistem aplikasi pribadi sendiri meliputi DNA AI Platform, App Launcher, FindGadget, dan DeskControl.
              </p>
            </div>

            <dl className="mt-8 divide-y divide-[#cec3ae] border-y border-[#cec3ae]">
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#231a14] sm:col-span-4">
                  Web dan Antarmuka
                </dt>
                <dd className="text-sm text-[#54453b] sm:col-span-8">
                  Next.js 16, React 19, TypeScript, Tailwind CSS, HTML5, CSS3, dan JavaScript untuk halaman klien serta dashboard internal.
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#231a14] sm:col-span-4">
                  Desktop dan Mobile
                </dt>
                <dd className="text-sm text-[#54453b] sm:col-span-8">
                  Electron 35 untuk klien Windows System Tray &amp; installer NSIS, serta Expo React Native untuk aplikasi pendamping Android.
                </dd>
              </div>
              <div className="grid gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                <dt className="text-sm font-bold text-[#231a14] sm:col-span-4">
                  Cloud, Data, dan AI
                </dt>
                <dd className="text-sm text-[#54453b] sm:col-span-8">
                  Firebase Firestore, Supabase PostgreSQL, Prisma ORM, MySQL, serta integrasi Google Gemini API untuk asisten dan pembaca dokumen.
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="#proyek"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-[#a64224] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#833219] active:bg-[#6d2914]"
              >
                Jelajahi 5 Proyek
              </Link>
              <a
                href="/CV_Rakha_Dzaky_Firdaus.pdf"
                download="CV_Rakha_Dzaky_Firdaus.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#7a6d5e] bg-[#fffdf8] px-5 py-2.5 text-sm font-semibold text-[#231a14] transition-colors hover:bg-[#ede7d8] active:bg-[#e1d9c6]"
              >
                Unduh CV (PDF)
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
