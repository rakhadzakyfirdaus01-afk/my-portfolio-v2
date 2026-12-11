import type { Metadata } from "next";
import { Lora, Plus_Jakarta_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3100"
  ),
  title: "Rakha Dzaky Firdaus | Fullstack & Cross-Platform Developer",
  description:
    "Portofolio edisi Tiga Alam (Udara, Darat, Laut) milik Rakha Dzaky Firdaus, menampilkan proyek PT DNA Survey, DNA AI Platform, App Launcher, FindGadget, dan DeskControl.",
  openGraph: {
    title: "Rakha Dzaky Firdaus | Fullstack & Cross-Platform Developer",
    description:
      "Portofolio Edisi Tiga Alam: PT DNA Survey, DNA AI Platform, App Launcher, FindGadget, dan DeskControl.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-portfolio-v2.png",
        width: 1200,
        height: 630,
        alt: "Portofolio Edisi Tiga Alam milik Rakha Dzaky Firdaus",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakha Dzaky Firdaus | Fullstack & Cross-Platform Developer",
    description:
      "Portofolio Edisi Tiga Alam: 5 proyek live (Web, Gemini AI, Windows Electron, dan Android Expo).",
    images: ["/og-portfolio-v2.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${lora.variable} ${plusJakarta.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
