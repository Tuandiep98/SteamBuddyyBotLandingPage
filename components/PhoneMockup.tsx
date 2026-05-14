"use client";

import { useEffect, useState } from "react";
import { withBase } from "@/lib/basePath";

// side: xác định hướng trồi ra khi xuất hiện
type Side = "left" | "right";
type Pos = {
  top?: string;
  bottom?: string;
  left?: string;
  right?: string;
  side: Side;
};

const slides: {
  src: string;
  alt: string;
  chip: { label: string; value: string; sub: string };
  card: {
    type: string;
    gradient: string;
    title: string;
    price: string;
    badge: string;
    badgeColor: string;
  };
  chipPos: Pos;
  cardPos: Pos;
}[] = [
  {
    src: withBase("/screenshots/screen-1.png"),
    alt: "Steam Buddy tìm game Elden Ring",
    chip: {
      label: "/search elden ring",
      value: "Elden Ring",
      sub: "390K · -34% 🔥",
    },
    card: {
      type: "game",
      gradient: "from-yellow-900 via-orange-950 to-stone-900",
      title: "ELDEN RING",
      price: "390.000đ",
      badge: "-34%",
      badgeColor: "text-green-400",
    },
    chipPos: { left: "-58px", bottom: "110px", side: "left" },
    cardPos: { right: "-68px", top: "70px", side: "right" },
  },
  {
    src: withBase("/screenshots/screen-2.png"),
    alt: "Khuyến mãi nổi bật trên Steam",
    chip: { label: "/deal", value: "Hades", sub: "120K · -70% 🔥" },
    card: {
      type: "game",
      gradient: "from-purple-900 via-red-950 to-zinc-900",
      title: "HADES",
      price: "120.000đ",
      badge: "-70%",
      badgeColor: "text-green-400",
    },
    chipPos: { left: "-62px", top: "230px", side: "left" },
    cardPos: { right: "-66px", bottom: "140px", side: "right" },
  },
  {
    src: withBase("/screenshots/screen-3.png"),
    alt: "Wishlist alert theo dõi giảm giá",
    chip: {
      label: "/wishlist alert",
      value: "🔔 Alert bật!",
      sub: "Hades đang giảm 70%",
    },
    card: {
      type: "alert",
      gradient: "from-purple-900 via-red-950 to-zinc-900",
      title: "HADES",
      price: "Giảm 70%!",
      badge: "XEM NGAY",
      badgeColor: "text-[#66c0f4]",
    },
    chipPos: { left: "-60px", top: "140px", side: "left" },
    cardPos: { right: "-64px", bottom: "100px", side: "right" },
  },
  {
    src: withBase("/screenshots/screen-4.png"),
    alt: "Random game picker",
    chip: { label: "/random", value: "Hollow Knight", sub: "99K · -50% 🎲" },
    card: {
      type: "game",
      gradient: "from-slate-800 via-cyan-950 to-zinc-900",
      title: "HOLLOW KNIGHT",
      price: "99.000đ",
      badge: "-50%",
      badgeColor: "text-green-400",
    },
    // đổi bên: chip phải, card trái
    chipPos: { right: "-60px", bottom: "130px", side: "right" },
    cardPos: { left: "-64px", top: "90px", side: "left" },
  },
  {
    src: withBase("/screenshots/screen-5.png"),
    alt: "Top wishlists cộng đồng Steam",
    chip: { label: "/top", value: "#1 Subnautica 2", sub: "695K · Sắp ra mắt" },
    card: {
      type: "top",
      gradient: "from-blue-900 via-cyan-950 to-slate-900",
      title: "SUBNAUTICA 2",
      price: "Sắp ra mắt",
      badge: "🚀 #1",
      badgeColor: "text-yellow-400",
    },
    chipPos: { left: "-58px", bottom: "160px", side: "left" },
    cardPos: { right: "-70px", top: "100px", side: "right" },
  },
  {
    src: withBase("/screenshots/screen-6.png"),
    alt: "Thống kê profile Steam cá nhân",
    chip: {
      label: "/profile",
      value: "1.247 giờ",
      sub: "86 games · 267 achievements",
    },
    card: {
      type: "profile",
      gradient: "from-slate-800 via-blue-950 to-zinc-900",
      title: "STEAM PROFILE",
      price: "86 games",
      badge: "267/1234 🏆",
      badgeColor: "text-yellow-400",
    },
    // đổi bên: chip phải, card trái
    chipPos: { right: "-58px", top: "220px", side: "right" },
    cardPos: { left: "-62px", bottom: "120px", side: "left" },
  },
];

const iconMap: Record<string, string> = {
  profile: "👤",
  top: "🏆",
  alert: "🔔",
  game: "🎮",
};

function floatingStyle(fading: boolean, side: Side, extraDelay = 0) {
  const hiddenX = side === "left" ? "-14px" : "14px";
  return {
    opacity: fading ? 0 : 1,
    transform: fading
      ? `scale(0.82) translateX(${hiddenX}) translateY(6px)`
      : "scale(1) translateX(0) translateY(0)",
    transition: fading
      ? `opacity 0.3s ease-in, transform 0.3s ease-in`
      : `opacity 0.55s ease-out ${extraDelay}ms, transform 0.65s cubic-bezier(0.34,1.56,0.64,1) ${extraDelay}ms`,
  };
}

export default function PhoneMockup() {
  const [current, setCurrent] = useState(0);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setFading(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % slides.length);
        setFading(false);
      }, 600);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const slide = slides[current];
  const { side: chipSide, ...chipPosStyle } = slide.chipPos;
  const { side: cardSide, ...cardPosStyle } = slide.cardPos;

  return (
    <div className="relative">
      {/* Glow */}
      <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-[#1b9bd1]/20 blur-3xl" />

      {/* Phone frame */}
      <div className="relative h-[700px] w-[340px] rounded-[2.5rem] border border-white/10 bg-[#0a0f1e] p-2 shadow-2xl">
        {/* Notch */}
        <div className="absolute left-1/2 top-3.5 z-20 h-1.5 w-20 -translate-x-1/2 rounded-full bg-black/60" />

        {/* Screen */}
        <div className="relative h-full overflow-hidden rounded-[2rem] bg-[#17212b]">
          {slides.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              className="absolute inset-0 h-full w-full object-cover object-top"
              style={{
                opacity: i === current ? (fading ? 0 : 1) : 0,
                transition: "opacity 0.5s ease-in-out",
              }}
            />
          ))}

          {/* Dot indicators */}
          <div className="absolute bottom-4 left-1/2 z-10 flex -translate-x-1/2 gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setFading(true);
                  setTimeout(() => {
                    setCurrent(i);
                    setFading(false);
                  }, 300);
                }}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? "20px" : "6px",
                  backgroundColor:
                    i === current
                      ? "rgba(27,155,209,1)"
                      : "rgba(255,255,255,0.3)",
                }}
                aria-label={`Screenshot ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Floating chip — lệnh */}
      <div
        className="absolute rounded-xl border border-white/10 bg-[#1c2733]/90 px-4 py-2.5 shadow-xl backdrop-blur-sm"
        style={{
          ...chipPosStyle,
          ...floatingStyle(fading, chipSide, 60),
        }}
      >
        <p className="font-mono text-[11px] text-[#1b9bd1]">
          {slide.chip.label}
        </p>
        <p className="text-sm font-bold text-white">{slide.chip.value}</p>
        <p className="text-[11px] text-gray-500">{slide.chip.sub}</p>
      </div>

      {/* Floating preview card */}
      <div
        className="absolute w-36 rounded-xl border border-white/10 bg-[#1c2733]/90 p-2.5 shadow-xl backdrop-blur-sm"
        style={{
          ...cardPosStyle,
          ...floatingStyle(fading, cardSide, 0),
        }}
      >
        <div
          className={`flex h-20 w-full items-center justify-center rounded-lg bg-gradient-to-br ${slide.card.gradient}`}
        >
          <span className="text-2xl">{iconMap[slide.card.type] ?? "🎮"}</span>
        </div>
        <p className="mt-2 text-[10px] font-bold leading-tight text-white">
          {slide.card.title}
        </p>
        <div className="mt-1 flex items-center justify-between gap-1">
          <p className="text-[10px] text-gray-300">{slide.card.price}</p>
          <p className={`text-[10px] font-semibold ${slide.card.badgeColor}`}>
            {slide.card.badge}
          </p>
        </div>
      </div>
    </div>
  );
}
