"use client";

import { useTranslation } from "@/lib/i18n/context";
import { useLandingData } from "@/lib/hooks/useLandingData";
import type { PlanFeature } from "@/lib/api/types";

function FeatureRow({ label }: { label: string }) {
  return (
    <li className="flex items-center gap-3 py-2">
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-green-500/20 text-xs text-green-400">
        ✓
      </span>
      <span className="text-sm text-gray-200">{label}</span>
    </li>
  );
}

export default function Pricing() {
  const { t, lang } = useTranslation();
  const { free, premium } = t.pricing;
  const { data } = useLandingData();

  const label = (f: PlanFeature) => (lang === "vi" ? f.label_vi : f.label_en);

  const freePlan = data?.plans.find((p) => p.id === "free");
  const premiumPlan = data?.plans.find((p) => p.id === "premium_1m");

  return (
    <section id="bang-gia" className="bg-[#0a0f1e] py-28">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-[#1b9bd1]">
            {t.pricing.label}
          </span>
          <h2 className="mt-3 text-4xl font-bold text-white sm:text-5xl">
            {t.pricing.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-gray-400">
            {t.pricing.sub}
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-2">
          {/* Free card */}
          <div className="flex flex-col rounded-3xl border border-white/10 bg-[#111827] p-8">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-gray-400">
                {free.name}
              </p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white">0đ</span>
                <span className="text-gray-500">{free.period}</span>
              </div>
              <p className="mt-2 text-sm text-gray-500">{free.sub}</p>
            </div>

            <ul className="mt-8 flex-1 divide-y divide-white/5">
              {freePlan
                ? freePlan.features.map((f) => (
                    <FeatureRow key={f.key} label={label(f)} />
                  ))
                : free.features.map((feat, i) => (
                    <FeatureRow key={i} label={feat} />
                  ))}
            </ul>

            <a
              href={data?.bot.url ?? "https://t.me/SteamBuddyyBot"}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center rounded-xl border border-white/15 px-6 py-3.5 text-base font-semibold text-white transition hover:border-white/30 hover:bg-white/5"
            >
              {free.btn}
            </a>
          </div>

          {/* Premium card */}
          <div className="relative flex flex-col rounded-3xl border border-[#1b9bd1]/50 bg-gradient-to-br from-[#0d1a2d] to-[#111827] p-8 shadow-[0_0_40px_rgba(27,155,209,0.15)]">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="rounded-full bg-[#1b9bd1] px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-white shadow-lg">
                {premium.badge}
              </span>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-[#66c0f4]">
                {premium.name}
              </p>
              <div className="mt-3 flex items-baseline gap-1">
                <span className="text-5xl font-extrabold text-white">
                  {premiumPlan ? `${premiumPlan.price_stars} ⭐` : "200 ⭐"}
                </span>
                <span className="text-gray-400">{premium.period}</span>
              </div>
              <p className="mt-2 text-sm text-gray-400">{premium.sub}</p>
            </div>

            <ul className="mt-8 flex-1 divide-y divide-white/5">
              {premiumPlan
                ? premiumPlan.features.map((f) => (
                    <FeatureRow key={f.key} label={label(f)} />
                  ))
                : premium.features.map((feat, i) => (
                    <FeatureRow key={i} label={feat} />
                  ))}
            </ul>

            <a
              href={data?.bot.url ?? "https://t.me/SteamBuddyyBot"}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-steam mt-8 flex items-center justify-center rounded-xl px-6 py-3.5 text-base font-semibold text-white"
            >
              {premium.btn}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
