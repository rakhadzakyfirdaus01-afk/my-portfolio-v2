import { ArrowUp, MessageCircle } from "lucide-react";

function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function GithubIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fillRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="ocean-zone relative z-10 border-t border-[#245268] bg-[#061822] py-10 text-xs text-[#b6d0de]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 sm:flex-row sm:px-6">
        <div className="text-center sm:text-left">
          <div className="font-semibold text-[#edf5f8]">
            &copy; {new Date().getFullYear()} Rakha Dzaky Firdaus
          </div>
          <div className="mt-1 text-[#b6d0de]">
            SMK Antartika 2 Sidoarjo &middot; Edisi Tiga Alam (Udara, Darat, Laut)
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href="https://www.instagram.com/d_fr_rak"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kunjungi Instagram @d_fr_rak"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#5890aa] bg-[#113748] text-[#edf5f8] transition-colors hover:border-[#8cd4e8] hover:text-[#8cd4e8]"
          >
            <InstagramIcon className="h-4 w-4" />
          </a>
          <a
            href="https://github.com/rakhadzakyfirdaus01-afk"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kunjungi GitHub rakhadzakyfirdaus01-afk"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#5890aa] bg-[#113748] text-[#edf5f8] transition-colors hover:border-[#8cd4e8] hover:text-[#8cd4e8]"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href="https://wa.me/6281228358630"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Kirim Pesan WhatsApp"
            className="flex h-11 w-11 items-center justify-center rounded-lg border border-[#5890aa] bg-[#113748] text-[#edf5f8] transition-colors hover:border-[#8cd4e8] hover:text-[#8cd4e8]"
          >
            <MessageCircle size={16} aria-hidden="true" />
          </a>
        </div>

        <a
          href="#top"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#5890aa] bg-[#113748] px-4 text-xs font-semibold text-[#edf5f8] transition-colors hover:border-[#8cd4e8] hover:text-[#8cd4e8]"
        >
          <span>Kembali ke Atas</span>
          <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
