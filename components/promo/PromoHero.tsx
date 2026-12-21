// Banner đầu trang /khuyen-mai khi KM Tết bật (FR-02, REQUIREMENTS 8.2, 9.1).
// Bố cục theo ảnh mẫu: nền đỏ, trái = breadcrumb + H1 trắng + 2 phiếu giảm kiểu bao lì xì + ghi chú;
// phải = ảnh showroom thật mờ dần vào nền đỏ, bảng hình thoi "Khuyến mãi Tết".
// Không ghi ngày áp dụng (Q6), không mã giảm giá: phần dưới phiếu là nút Gọi / Zalo.
import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/data/types";
import { site, tetPromo } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

type Crumb = { href?: string; label: string };

export function PromoHero({ image, crumbs }: { image: ImageAsset; crumbs: Crumb[] }) {
  const [tier1, tier2] = tetPromo.tiers;
  const coupons = [
    { tier: tier1, href: site.phone.tel, cta: "Gọi nhận ưu đãi", icon: <PhoneIcon className="size-4" />, external: false },
    { tier: tier2, href: site.zalo, cta: "Nhắn Zalo", icon: <ZaloIcon className="size-[18px]" />, external: true },
  ];

  return (
    <section className="relative isolate overflow-hidden bg-promo-red text-white">
      {/* Ảnh thật bên phải, mép trái mờ vào nền đỏ. Dưới lg: phủ đỏ đậm để chữ dễ đọc */}
      <div aria-hidden className="absolute inset-0 -z-10 lg:left-auto lg:w-[56%]">
        <Image src={image.src} alt="" fill preload sizes="(min-width: 1024px) 56vw, 100vw" className="object-cover object-[center_75%]" />
        <div className="absolute inset-0 bg-promo-red/90 lg:bg-transparent lg:bg-gradient-to-r lg:from-promo-red lg:via-promo-red/50 lg:to-promo-red/0" />
      </div>

      {/* Bảng hình thoi (desktop) */}
      <div aria-hidden className="pointer-events-none absolute top-1/2 right-[clamp(40px,14vw,260px)] hidden -translate-y-1/2 lg:block">
        <div className="grid size-[clamp(170px,14vw,230px)] rotate-45 place-items-center rounded-[10px] border-[6px] border-promo-red-dark bg-cream-100 p-2.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.55)]">
          <div className="grid size-full place-items-center rounded-[4px] border-2 border-promo-yellow">
            <div className="-rotate-45 text-center">
              <p className="text-[13px] font-semibold uppercase tracking-[0.2em] text-wood-700">Đồ Gỗ Trường Phát</p>
              <p className="mt-1 text-[clamp(26px,2.3vw,36px)] font-extrabold uppercase leading-[1.05] text-promo-red">
                Khuyến mãi
                <br />
                Tết
              </p>
            </div>
          </div>
        </div>
      </div>

      <Container className="flex min-h-[498px] flex-col justify-center py-7 sm:py-8 min-[390px]:min-h-[462px] sm:min-h-[416px] lg:min-h-[492px]">
        <div className="lg:max-w-[min(52%,640px)]">
          <nav aria-label="Đường dẫn" className="animate-hero-in">
            <ol className="flex flex-wrap items-center gap-x-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-white/80">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-white hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="inline-flex min-h-11 items-center text-white">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden>/</span>}
                </li>
              ))}
            </ol>
          </nav>

          {/* Chữ vàng trên nền đỏ chỉ cho số % cỡ lớn (REQUIREMENTS 9.1) */}
          <h1
            className="animate-hero-in text-[28px] font-bold leading-[1.15] tracking-[-0.02em] sm:text-[36px] lg:text-[clamp(36px,3.2vw,50px)]"
            style={{ animationDelay: "80ms" }}
          >
            {tetPromo.title} giảm đến <span className="text-promo-yellow">{tier2.percent}%</span> hoá&nbsp;đơn
          </h1>

          <ul className="animate-hero-in mt-5 grid max-w-[560px] grid-cols-2 gap-3 sm:gap-4 lg:mt-7" style={{ animationDelay: "160ms" }}>
            {coupons.map(({ tier, href, cta, icon, external }) => (
              <li key={tier.percent}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="press group flex h-full flex-col overflow-hidden rounded-[12px] bg-promo-red-dark p-1.5 shadow-[0_12px_28px_-16px_rgb(0_0_0/0.6)] outline-offset-4 focus-visible:outline-3 focus-visible:outline-white"
                >
                  {/* Nắp bao lì xì: mép dưới cong */}
                  <span className="flex flex-1 flex-col items-center rounded-t-[8px] rounded-b-[50%_22px] bg-cream-100 px-2 pt-3 pb-5 text-center sm:pt-4 sm:pb-6">
                    <span className="flex items-baseline gap-1 font-extrabold leading-none text-promo-red">
                      <span className="text-[13px] uppercase sm:text-[15px]">Giảm</span>
                      <span className="text-[34px] tracking-[-0.03em] sm:text-[44px]">{tier.percent}%</span>
                    </span>
                    <span className="mt-2 text-[14px] font-semibold leading-snug text-wood-900 sm:text-[15px]">
                      {noOrphan(tier.label)}
                    </span>
                  </span>
                  <span className="flex min-h-11 items-center justify-center gap-1.5 px-2 pt-2 pb-1 text-[14px] font-bold whitespace-nowrap text-white sm:text-[15px]">
                    {icon}
                    {cta}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
