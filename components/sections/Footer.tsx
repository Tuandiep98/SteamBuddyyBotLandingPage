"use client";

import { useTranslation } from "@/lib/i18n/context";
import { withBase } from "@/lib/basePath";

export default function Footer() {
  const { t, lang } = useTranslation();

  const privacyUrl =
    lang === "vi"
      ? "https://tuandiep98.github.io/SteamBuddyyBotPrivacy/privacy-vi.html"
      : "https://tuandiep98.github.io/SteamBuddyyBotPrivacy/privacy-en.html";

  return (
    <footer className="border-t border-white/5 bg-[#0a0f1e] py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <img
              src={withBase("/logo.png")}
              alt="Steam Buddy"
              className="h-7 w-7 rounded-full object-cover"
            />
            <span className="text-sm font-bold text-white">STEAM BUDDY</span>
          </div>

          <p className="text-xs text-gray-500">
            © {new Date().getFullYear()} Steam Buddy
          </p>

          <div className="flex items-center gap-4">
            <a
              href={privacyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-500 transition hover:text-gray-300"
            >
              {t.footer.privacy}
            </a>
            <a
              href="https://t.me/tuandiep98"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-gray-500 transition hover:text-gray-300"
            >
              @tuandiep98
            </a>
            <a
              href="https://t.me/SteamBuddyyBot"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#1b9bd1] transition hover:text-[#66c0f4]"
            >
              @SteamBuddyyBot
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
