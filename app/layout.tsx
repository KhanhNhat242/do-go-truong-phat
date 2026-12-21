import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Suspense } from "react";
import { site } from "@/data/site";
import { colors } from "@/lib/theme";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { StickyBottomBar } from "@/components/layout/StickyBottomBar";
import { RevealObserver } from "@/components/RevealObserver";
import { AntdProvider } from "@/components/AntdProvider";

// Font hỗ trợ tiếng Việt (REQUIREMENTS 9.2)
const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  // TODO(sale): tên miền chính thức — đặt NEXT_PUBLIC_SITE_URL khi deploy
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: `${site.name} – Nội thất gỗ Long Xuyên, Châu Đốc`,
    template: `%s | ${site.name}`,
  },
  description:
    "Giường ngủ, tủ quần áo, bàn ghế gỗ cho gia đình An Giang. Hàng có sẵn, nhận đóng theo yêu cầu, miễn phí vận chuyển và lắp đặt, trả góp 0%. 2 cửa hàng Long Xuyên & Châu Đốc.",
  openGraph: {
    type: "website",
    locale: "vi_VN",
    siteName: site.name,
  },
};

export const viewport: Viewport = {
  themeColor: colors.wood900,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="vi" className={`${beVietnam.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <Suspense fallback={null}>
          <AntdRegistry layer>
            <AntdProvider>
              <Header />
              <main className="flex-1">{children}</main>
              <Footer />
              <StickyBottomBar />
              <RevealObserver />
            </AntdProvider>
          </AntdRegistry>
        </Suspense>
      </body>
    </html>
  );
}
