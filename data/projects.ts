export type ProjectCategory = "web" | "ai" | "cross-platform";

export interface CaseStudyChallenge {
  title: string;
  detail: string;
}

export interface ProjectCaseStudy {
  company: string;
  role: string;
  period: string;
  problem: string;
  goal: string;
  activities: string[];
  challenges: CaseStudyChallenge[];
  workflowSteps: string[];
  outcome: string;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  platforms: string[];
  description: string;
  tags: string[];
  image: string;
  imageMode: "screenshot" | "icon";
  iconBg?: string;
  liveUrl: string;
  caseStudy: ProjectCaseStudy;
}

export const projects: Project[] = [
  {
    id: "dna-client-survey",
    title: "PT DNA Client Experience Survey",
    subtitle: "Web Survei Klien & Dashboard Admin Internal",
    category: "web",
    platforms: ["Web App", "Supabase Cloud"],
    description:
      "Sistem survei kepuasan klien 5 tahap untuk PT DNA Jaya Group dengan alur deklarasi ulasan Google Maps, kompresi foto otomatis di browser, integrasi Supabase, serta dashboard khusus admin.",
    tags: ["HTML5", "CSS3", "JavaScript", "Supabase", "Vercel"],
    image: "/dna-survey-preview.png",
    imageMode: "screenshot",
    liveUrl: "https://pt-dna-survey.vercel.app/",
    caseStudy: {
      company: "PT DNA Jaya Group",
      role: "Web Developer Intern (PKL)",
      period: "20 Juli - 4 Desember 2026",
      problem:
        "PT DNA Jaya Group membutuhkan media survei kepuasan klien yang cepat diisi dari ponsel klien, sekaligus pusat pemantauan internal yang rapi agar data ulasan dan foto bukti mudah diverifikasi.",
      goal:
        "Membangun halaman web survei klien interaktif beserta dashboard khusus admin yang terhubung langsung ke basis data PostgreSQL di Supabase.",
      activities: [
        "Membuat halaman web survei kepuasan klien 5 tahap menggunakan HTML5, CSS3, dan JavaScript.",
        "Mengembangkan dashboard admin internal untuk memantau, menyaring, dan mengelola kiriman survei klien.",
        "Mengatur tabel, relasi, dan koneksi Supabase untuk penyimpanan data survei secara real-time.",
        "Menyempurnakan tata letak dan responsivitas antarmuka pada web klien maupun dashboard admin.",
      ],
      challenges: [
        {
          title: "Alur pengisian survei 5 tahap yang ringan di ponsel",
          detail:
            "Menyusun urutan penilaian layanan, deklarasi ulasan Google Maps, hingga kompresi foto di sisi browser agar proses pengiriman tetap cepat pada jaringan seluler.",
        },
        {
          title: "Sinkronisasi data antara web klien dan dashboard admin",
          detail:
            "Menyiapkan struktur tabel Supabase sehingga setiap masukan dari web publik langsung muncul dan mudah diperiksa di panel admin.",
        },
        {
          title: "Keterbacaan antarmuka di berbagai layar",
          detail:
            "Melakukan iterasi perbaikan desain UI/UX memakai CSS modern agar hierarki teks dan tombol nyaman diakses dari ponsel maupun desktop.",
        },
      ],
      workflowSteps: [
        "Klien membuka web survei publik dan mengisi identitas singkat",
        "Klien memberi penilaian pengalaman layanan secara bertahap",
        "Tahap deklarasi ulasan Google Maps terpadu di dalam alur survei",
        "Unggah foto pendukung dengan kompresi otomatis di browser",
        "Data tersimpan di Supabase dan dipantau lewat dashboard admin",
      ],
      outcome:
        "Aktif online di pt-dna-survey.vercel.app dan digunakan sebagai hasil proyek magang di PT DNA Jaya Group dengan predikat SANGAT BAIK.",
    },
  },
  {
    id: "dna-ai-platform",
    title: "DNA AI Platform",
    subtitle: "Workspace Asisten Gemini AI untuk Web & Desktop",
    category: "ai",
    platforms: ["Web Next.js", "Windows Electron v2.0"],
    description:
      "Platform alat kerja berbasis Gemini AI dengan asisten percakapan, OCR dan pembaca dokumen (PDF, DOCX, Excel), generator prompt & desain gambar, hapus latar belakang, penerjemah, serta klien desktop Windows dengan shortcut Alt+Space.",
    tags: ["Next.js 16", "TypeScript", "Gemini AI", "Prisma", "Electron"],
    image: "/dna-ai-preview.png",
    imageMode: "screenshot",
    liveUrl: "https://dna-ai-tools-one.vercel.app/",
    caseStudy: {
      company: "Proyek Mandiri & Eksplorasi AI",
      role: "Fullstack & Desktop Developer",
      period: "2026",
      problem:
        "Pengguna sering berpindah banyak situs terpisah untuk mengobrol dengan AI, mengekstrak teks dokumen/OCR, menghapus latar gambar, menerjemahkan naskah, dan mengelola riwayat kerja.",
      goal:
        "Menyatukan berbagai perangkat kerja berbasis Google Gemini AI dalam satu aplikasi web Next.js dan klien desktop Electron dengan autentikasi, riwayat tersimpan, serta akses cepat dari system tray.",
      activities: [
        "Merancang antarmuka modular Next.js 16 (App Router) dengan modul asisten, dokumen, OCR, desain gambar, debugger, translator, dan voice companion.",
        "Menghubungkan Google GenAI SDK, pemrosesan file (PDF-lib, DOCX, ExcelJS), serta penghapus latar gambar langsung di browser.",
        "Mengatur autentikasi pengguna dengan NextAuth dan penyimpanan data riwayat memakai Prisma ORM.",
        "Membungkus aplikasi menjadi klien desktop Windows berbasis Electron 35 dengan System Tray dan shortcut global Alt+Space.",
      ],
      challenges: [
        {
          title: "Integrasi banyak fitur AI tanpa membuat navigasi membingungkan",
          detail:
            "Memecah fitur menjadi ruang kerja terpisah (asisten, dokumen, OCR, prompt gambar, penerjemah) dengan tema dan dukungan multi-bahasa (next-intl).",
        },
        {
          title: "Pengalaman login Google yang mulus di klien Electron",
          detail:
            "Menangani popup Google Sign-In, preload script aman, dan splash screen di aplikasi desktop Windows.",
        },
      ],
      workflowSteps: [
        "Pengguna masuk melalui web atau memanggil klien desktop dengan Alt+Space",
        "Memilih modul kerja (Asisten, OCR, Dokumen, Gambar, atau Penerjemah)",
        "Memproses teks, gambar, atau file dokumen lewat Gemini AI dan tool lokal",
        "Menyimpan riwayat hasil dan profil pengguna ke database lewat Prisma",
        "Mengekspor hasil dokumen atau aset langsung dari workspace",
      ],
      outcome:
        "Tersedia online di dna-ai-tools-one.vercel.app dan dapat dijalankan sebagai aplikasi desktop Windows via Electron v2.0.0.",
    },
  },
  {
    id: "app-launcher",
    title: "App Launcher",
    subtitle: "Hub Ekosistem Aplikasi Lintas Platform",
    category: "cross-platform",
    platforms: ["Web Next.js", "Windows Electron v2.3", "Android Expo v1.4"],
    description:
      "Pusat peluncur dan pengelola seluruh ekosistem aplikasi pribadi (DNA AI, FindGadget, DeskControl) bergaya desktop client dengan deteksi aplikasi lokal, notifikasi pembaruan otomatis, uninstaller native, serta pendamping Android.",
    tags: ["Next.js 16", "Electron", "Expo React Native", "Firebase", "TypeScript"],
    image: "/app-launcher-icon.png",
    imageMode: "icon",
    iconBg: "#141413",
    liveUrl: "https://app-launcher-ochre.vercel.app/",
    caseStudy: {
      company: "Rakha App Ecosystem",
      role: "Creator & Fullstack Developer",
      period: "2026",
      problem:
        "Mengelola instalasi, pembaruan versi, dan peluncuran beberapa aplikasi desktop serta mobile secara terpisah merepotkan dan rawan perbedaan versi antar perangkat.",
      goal:
        "Membangun satu launcher terpadu untuk Web, Windows (Electron), dan Android (Expo React Native) dengan katalog aplikasi tersinkron melalui Firebase Firestore.",
      activities: [
        "Mengembangkan web portal & admin katalog aplikasi memakai Next.js 16 dan Firebase Firestore.",
        "Membangun klien desktop Electron v2.3.1 dengan system tray, modul deteksi aplikasi terpasang, self-updater, serta uninstaller Windows yang dilengkapi unit test.",
        "Mengembangkan aplikasi mobile Android dengan Expo React Native v1.4.0 dan modul native launcher-installer.",
        "Menyusun aturan keamanan firestore.rules dan jembatan autentikasi mobile-web.",
      ],
      challenges: [
        {
          title: "Deteksi status instalasi dan pembaruan otomatis di Windows",
          detail:
            "Menulis modul khusus (app-detector, self-updater, app-uninstaller) dengan pengujian otomatis node --test agar peluncuran dan hapus pasang berjalan konsisten.",
        },
        {
          title: "Konsistensi katalog antara Web, Desktop, dan Android",
          detail:
            "Memanfaatkan Firebase Firestore sebagai sumber data tunggal untuk daftar aplikasi, versi rilis terbaru, dan tautan unduhan installer.",
        },
      ],
      workflowSteps: [
        "Pengguna membuka App Launcher di Web, Desktop Windows, atau Android",
        "Klien menyinkronkan katalog aplikasi dan versi terbaru dari Firestore",
        "Modul detektor memeriksa aplikasi mana yang sudah terpasang di perangkat",
        "Pengguna dapat mengunduh, memperbarui, membuka, atau mencopot aplikasi langsung",
        "Admin dapat mengelola rilis aplikasi melalui panel admin terintegrasi",
      ],
      outcome:
        "Aktif online di app-launcher-ochre.vercel.app dan menjadi gerbang utama ekosistem FindGadget, DNA AI, serta DeskControl.",
    },
  },
  {
    id: "find-gadget",
    title: "FindGadget",
    subtitle: "Pelacak Perangkat Dua Arah Laptop & HP",
    category: "cross-platform",
    platforms: ["Web Next.js", "Windows Electron v2.0", "Android Expo v1.2"],
    description:
      "Aplikasi pelacakan perangkat dua arah antara laptop Windows dan HP Android melalui cloud dashboard: telemetri baterai real-time, lokasi GPS latar belakang, sirene system tray, lampu strobe layar, serta kontrol senter kamera.",
    tags: ["Next.js 16", "Electron", "Expo React Native", "Firebase", "TypeScript"],
    image: "/findgadget-icon.png",
    imageMode: "icon",
    iconBg: "#e8f3fc",
    liveUrl: "https://find-gadget.vercel.app/",
    caseStudy: {
      company: "Rakha App Ecosystem",
      role: "Creator & Cross-Platform Developer",
      period: "2026",
      problem:
        "Mencari laptop atau HP yang terselip sering terkendala karena layanan pelacak bawaan terpisah antar sistem operasi Windows dan Android.",
      goal:
        "Membuat node pelacak dua arah berbasis akun tunggal yang menghubungkan HP Android, laptop Windows, dan dashboard web secara real-time.",
      activities: [
        "Membangun dashboard web Next.js 16 dan sinkronisasi status perangkat real-time via Firebase Firestore.",
        "Mengembangkan agen desktop Windows Electron v2.0.0 dengan pembacaan telemetri baterai, sirene tray, serta overlay flash layar (strobe.html).",
        "Mengembangkan aplikasi Android Expo React Native v1.2.0 dengan layanan GPS latar belakang, expo-battery, expo-audio untuk alarm, dan expo-camera untuk senter.",
        "Menyiapkan alur otentikasi cloud dan aturan akses data per pengguna di Firestore.",
      ],
      challenges: [
        {
          title: "Sinkronisasi perintah dua arah secara cepat",
          detail:
            "Memastikan perintah bunyikan sirene, nyalakan flash/strobe, dan pembaruan status baterai terkirim cepat dari dashboard web atau HP ke laptop Windows.",
        },
        {
          title: "Izin perangkat keras lintas platform",
          detail:
            "Mengatur izin lokasi latar belakang, foreground service, audio, dan kamera pada Android sambil menjaga aplikasi desktop ringan di system tray Windows.",
        },
      ],
      workflowSteps: [
        "Perangkat Windows dan Android masuk dengan akun yang sama dan mendaftar sebagai node",
        "Setiap perangkat mengirim telemetri baterai, status aktif, dan lokasi secara berkala",
        "Pemilik membuka dashboard web atau aplikasi pendamping untuk memantau perangkat",
        "Pemilik mengirim perintah jarak jauh (sirene, strobe layar, atau senter)",
        "Node tujuan langsung mengeksekusi sinyal agar perangkat cepat ditemukan",
      ],
      outcome:
        "Aktif online di find-gadget.vercel.app dengan klien desktop Windows v2.0.0 dan aplikasi mobile Android v1.2.0.",
    },
  },
  {
    id: "desk-control",
    title: "DeskControl",
    subtitle: "Remote Media, Power Safety & Monitor Sistem Windows",
    category: "cross-platform",
    platforms: ["Web Next.js", "Windows Electron v1.0", "Android Expo v1.0"],
    description:
      "Pengendali jarak jauh laptop Windows dari HP Android maupun Web dalam ekosistem App Launcher: kendali pemutar media, master volume, matikan layar, timer sleep atau restart aman, serta pantauan langsung CPU, RAM, dan Disk.",
    tags: ["Next.js", "Electron", "Expo React Native", "Firebase", "Node.js"],
    image: "/deskcontrol-icon.png",
    imageMode: "icon",
    iconBg: "#1b1a18",
    liveUrl: "https://desk-control-three.vercel.app/",
    caseStudy: {
      company: "Rakha App Ecosystem",
      role: "Creator & Systems Developer",
      period: "2026",
      problem:
        "Mengatur volume, jeda media, mematikan layar, menjadwalkan sleep/restart, atau memantau beban CPU/RAM laptop dari jarak jauh biasanya memerlukan aplikasi remote desktop berat.",
      goal:
        "Menyediakan kendali sistem Windows yang ringan dan aman lewat HP Android dan dashboard web dengan komunikasi perintah terstruktur serta pantauan hardware real-time.",
      activities: [
        "Membangun Windows System Tray client berbasis Electron dengan bridge kontrol media, volume, layar, power timer, dan pembaca metrik CPU/RAM/Disk.",
        "Mengembangkan dashboard web Next.js dan aplikasi Android Expo React Native v1.0.0 untuk mengirim perintah jarak jauh.",
        "Menulis kontrak data bersama di folder shared serta pengujian otomatis (deskcontrol-contract.test.ts dan win-bridge.test.js).",
        "Mengintegrasikan sinkronisasi real-time Firebase Firestore dan aturan keamanan firestore.rules.",
      ],
      challenges: [
        {
          title: "Keamanan perintah daya (sleep dan restart)",
          detail:
            "Merancang mekanisme power safety dengan timer yang dapat dibatalkan agar laptop tidak mati mendadak tanpa konfirmasi.",
        },
        {
          title: "Kontrak perintah konsisten antara Web, Mobile, dan Windows Bridge",
          detail:
            "Memisahkan skema pesan ke modul shared dan memvalidasinya lewat test otomatis sebelum dibundel ke aplikasi Electron.",
        },
      ],
      workflowSteps: [
        "Klien DeskControl berjalan tenang di System Tray Windows",
        "Klien mengirim status live CPU, RAM, Disk, dan volume ke Firebase",
        "Pengguna membuka aplikasi DeskControl di Android atau browser Web",
        "Pengguna menekan kontrol media, volume, matikan layar, atau timer sleep",
        "Windows bridge menerima perintah terverifikasi dan mengeksekusinya secara lokal",
      ],
      outcome:
        "Aktif online di desk-control-three.vercel.app dan terhubung langsung ke ekosistem App Launcher.",
    },
  },
];
