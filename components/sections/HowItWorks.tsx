"use client";

import { useTranslation } from "@/lib/i18n/context";

export default function HowItWorks() {
  const { t } = useTranslation();

  return (
    <section id="cach-hoat-dong" className="bg-[#0a0f1e] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#1b9bd1]">
            {t.howItWorks.label}
          </span>
          <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {t.howItWorks.heading}
          </h2>
        </div>

        <div className="mt-16 grid gap-8 sm:grid-cols-3">
          {t.howItWorks.steps.map((s, i) => (
            <div key={i} className="relative text-center">
              {i < t.howItWorks.steps.length - 1 && (
                <div className="absolute left-1/2 top-8 hidden h-0.5 w-full bg-gradient-to-r from-[#1b9bd1]/50 to-transparent sm:block" />
              )}
              <div className="relative mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#1b9bd1]/30 bg-[#1b9bd1]/10">
                <span className="text-xl font-black text-[#66c0f4]">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="mb-3 text-lg font-semibold text-white">
                {s.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href="https://t.me/SteamBuddyyBot"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-steam inline-flex items-center gap-2 rounded-lg px-8 py-3 text-sm font-semibold text-white"
          >
            {t.howItWorks.btn}
          </a>
        </div>
      </div>
    </section>
  );
}
