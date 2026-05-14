# Skill: Next.js Landing Page (SEO + Responsive)

## Khởi tạo project mới

```bash
npx create-next-app@latest . \
  --typescript \
  --tailwind \
  --eslint \
  --app \
  --src-dir \
  --import-alias "@/*"
```

## Cấu trúc Metadata chuẩn SEO

```tsx
// app/layout.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Steam Buddy — Tên trang",
    template: "%s | Steam Buddy",
  },
  description: "Mô tả ngắn gọn, 150-160 ký tự, chứa keyword chính.",
  openGraph: {
    title: "Steam Buddy",
    description: "Mô tả cho mạng xã hội",
    url: "https://steambuddy.app",
    siteName: "Steam Buddy",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Steam Buddy",
    description: "Mô tả Twitter",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
  canonical: "https://steambuddy.app",
};
```

## Template Section Component

```tsx
// components/sections/Hero.tsx
export default function Hero() {
  return (
    <section className="px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-28">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Tiêu đề chính
        </h1>
        <p className="mt-4 text-base text-gray-600 sm:text-lg lg:text-xl">
          Mô tả ngắn gọn giá trị sản phẩm.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <a
            href="#"
            className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700"
          >
            Bắt đầu miễn phí
          </a>
        </div>
      </div>
    </section>
  );
}
```

## Responsive Checklist

- [ ] Mobile (375px): 1 cột, font nhỏ hơn, padding thu gọn
- [ ] Tablet (768px): 2 cột nếu cần, font trung bình
- [ ] Desktop (1280px): layout đầy đủ, max-w container

## SEO Checklist

- [ ] `<h1>` duy nhất trên trang
- [ ] `alt` text trên tất cả `<img>` / `next/image`
- [ ] `metadata` export đầy đủ (title, description, openGraph)
- [ ] File `public/robots.txt` và `public/sitemap.xml`
- [ ] HTTPS (Vercel tự cấu hình)
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms

## Deploy lên Vercel

```bash
npm i -g vercel
vercel --prod
```

Hoặc kết nối GitHub repo → Vercel auto-deploy mỗi khi push.

## Các section thường có trong landing page

| Section     | Component              | Mục đích                       |
| ----------- | ---------------------- | ------------------------------ |
| Hero        | `sections/Hero`        | Hook người dùng, CTA chính     |
| Features    | `sections/Features`    | Nêu tính năng nổi bật          |
| HowItWorks  | `sections/HowItWorks`  | Giải thích cách dùng           |
| Pricing     | `sections/Pricing`     | Bảng giá                       |
| Testimonial | `sections/Testimonial` | Social proof                   |
| FAQ         | `sections/FAQ`         | Giải đáp thắc mắc, tốt cho SEO |
| Footer      | `sections/Footer`      | Links, contact, legal          |
