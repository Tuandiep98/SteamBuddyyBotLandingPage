"use client";

import { useTranslation } from "@/lib/i18n/context";

const icons = ["🔍", "🔔", "🎯", "📊", "🎲", "👥"];

export default function Features() {
  const { t } = useTranslation();

  return (
    <section id="tinh-nang" className="bg-[#0d1426] py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#1b9bd1]">
            {t.features.label}
          </span>
          <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {t.features.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-gray-400">
            {t.features.sub}
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {t.features.items.map((f, i) => (
            <div
              key={i}
              className="rounded-2xl border border-white/5 bg-[#111827] p-8 transition hover:border-[#1b9bd1]/30 hover:bg-[#111827]/80"
            >
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-[#1b9bd1]/10 text-2xl">
                {icons[i]}
              </div>
              <h3 className="mb-2 text-base font-semibold text-white">
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
