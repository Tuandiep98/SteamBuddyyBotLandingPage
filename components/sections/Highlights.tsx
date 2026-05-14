"use client";

import { useTranslation } from "@/lib/i18n/context";

const icons = ["⚡", "🎯", "🆓"];

export default function Highlights() {
  const { t } = useTranslation();

  return (
    <section
      id="uu-diem"
      className="border-t border-white/5 bg-[#0d1426] py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-3">
          {t.highlights.items.map((h, i) => (
            <div key={i} className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#1b9bd1]/10 text-2xl">
                {icons[i]}
              </div>
              <div>
                <h3 className="mb-1 font-semibold text-white">{h.title}</h3>
                <p className="text-sm text-gray-400">{h.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
