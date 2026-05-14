"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n/context";
import { withBase } from "@/lib/basePath";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, lang, toggleLang } = useTranslation();

  const navLinks = [
    { label: t.nav.features, href: "#tinh-nang" },
    { label: t.nav.howItWorks, href: "#cach-hoat-dong" },
    { label: t.nav.pricing, href: "#bang-gia" },
    { label: t.nav.faq, href: "#faq" },
  ];

  const LangToggle = ({ className = "" }: { className?: string }) => (
    <button
      onClick={toggleLang}
      className={`flex items-center gap-1 rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold transition hover:border-white/30 ${className}`}
      aria-label="Toggle language"
    >
      <span className={lang === "vi" ? "text-white" : "text-gray-500"}>VI</span>
      <span className="text-gray-600">/</span>
      <span className={lang === "en" ? "text-white" : "text-gray-500"}>EN</span>
    </button>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-[#0d1426]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2">
            <img
              src={withBase("/logo.png")}
              alt="Steam Buddy"
              className="h-9 w-9 rounded-full object-cover"
            />
            <span className="text-base font-bold tracking-wide text-white">
              STEAM BUDDY
            </span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-300 transition hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Desktop right: lang toggle + CTA */}
          <div className="hidden items-center gap-3 md:flex">
            <LangToggle />
            <a
              href="https://t.me/SteamBuddyyBot"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#1b9bd1] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1a82b5]"
            >
              {t.nav.openTelegram}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="border-t border-white/10 pb-4 md:hidden">
            <div className="py-3">
              <LangToggle />
            </div>
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block py-3 text-sm text-gray-300 hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://t.me/SteamBuddyyBot"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 block rounded-md bg-[#1b9bd1] px-4 py-2 text-center text-sm font-semibold text-white"
            >
              {t.nav.openTelegram}
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
