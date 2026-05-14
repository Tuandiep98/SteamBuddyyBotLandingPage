import type { Metadata } from "next";
import { LanguageProvider } from "@/lib/i18n/context";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Steam Buddy — Trợ lý game Steam ngay trong Telegram",
    template: "%s | Steam Buddy",
  },
  description:
    "Tìm game, theo dõi khuyến mãi, nhận thông báo theo sở thích và gợi ý game phù hợp với bạn — ngay trong Telegram.",
  openGraph: {
    title: "Steam Buddy — Trợ lý game Steam ngay trong Telegram",
    description:
      "Tìm game, theo dõi khuyến mãi, nhận thông báo và gợi ý game cá nhân hóa.",
    siteName: "Steam Buddy",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
    locale: "vi_VN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Steam Buddy",
    description: "Trợ lý game Steam ngay trong Telegram",
    images: ["/og-image.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" suppressHydrationWarning>
      <body>
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
