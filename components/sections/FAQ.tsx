"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n/context";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const { t } = useTranslation();

  return (
    <section id="faq" className="bg-[#0a0f1e] py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#1b9bd1]">
            {t.faq.label}
          </span>
          <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {t.faq.heading}
          </h2>
        </div>

        <div className="mt-12 flex flex-col gap-3">
          {t.faq.items.map((faq, i) => (
            <div
              key={i}
              className="overflow-hidden rounded-xl border border-white/5 bg-[#111827]"
            >
              <button
                className="flex w-full items-center justify-between px-6 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}
              >
                <span className="text-sm font-semibold text-white">
                  {faq.q}
                </span>
                <svg
                  className={`h-5 w-5 shrink-0 text-gray-400 transition-transform ${open === i ? "rotate-180" : ""}`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {open === i && (
                <div className="border-t border-white/5 px-6 pb-4 pt-3">
                  <p className="text-sm leading-relaxed text-gray-400">
                    {faq.a}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
