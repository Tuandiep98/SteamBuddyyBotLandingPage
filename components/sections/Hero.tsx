"use client";

import { useTranslation } from "@/lib/i18n/context";
import { useLandingData } from "@/lib/hooks/useLandingData";
import PhoneMockup from "@/components/PhoneMockup";
import { withBase } from "@/lib/basePath";

export default function Hero() {
  const { t } = useTranslation();
  const { data } = useLandingData();

  return (
    <section
      className="relative min-h-screen overflow-hidden pt-16"
      style={{
        backgroundImage: `url('${withBase("/hero-bg.png")}')`,
        backgroundSize: "cover",
        backgroundPosition: "center top",
        backgroundRepeat: "no-repeat",
      }}
    >
      <div className="absolute inset-0 bg-[#0d1426]/70 backdrop-blur-[1px]" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center gap-12 lg:flex-row lg:justify-between lg:gap-8">
          {/* Left: Text */}
          <div className="flex flex-col items-start pt-16 lg:max-w-xl lg:pt-0">
            <div className="mb-6 flex items-center gap-2 rounded-full border border-[#1b9bd1]/30 bg-[#1b9bd1]/10 px-5 py-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
              <span className="text-sm font-semibold uppercase tracking-widest text-[#66c0f4]">
                {t.hero.badge}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
              Steam Buddy
              <br />
              <span className="text-[#66c0f4]">{t.hero.headline2}</span>
            </h1>

            <p className="mt-6 text-lg leading-relaxed text-gray-300 sm:text-xl">
              {t.hero.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href={data?.bot.url ?? "https://t.me/SteamBuddyyBot"}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-steam flex items-center justify-center gap-2 rounded-lg px-8 py-4 text-base font-semibold text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-white">
                  <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.96 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
                </svg>
                {t.hero.btnPrimary}
              </a>
              <a
                href="#tinh-nang"
                className="flex items-center justify-center rounded-lg border border-white/20 px-8 py-4 text-base font-semibold text-white transition hover:border-white/40 hover:bg-white/5"
              >
                {t.hero.btnSecondary}
              </a>
            </div>

            <div className="mt-12 flex gap-10 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-white">
                  {data ? data.stats.total_users.toLocaleString() : "—"}
                </p>
                <p className="mt-1 text-sm text-gray-500">{t.hero.statUsers}</p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">
                  {data ? data.stats.total_searches.toLocaleString() : "—"}
                </p>
                <p className="mt-1 text-sm text-gray-500">
                  {t.hero.statSearches}
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">24/7</p>
                <p className="mt-1 text-sm text-gray-500">
                  {t.hero.statOnline}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center pb-12 lg:pb-0">
            <PhoneMockup />
          </div>
        </div>
      </div>
    </section>
  );
}
