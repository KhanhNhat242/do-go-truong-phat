// Banner đầu trang /khuyen-mai khi KM Tết bật (FR-02, REQUIREMENTS 8.2, 9.1). Bố cục theo ảnh mẫu Tết chủ dự án gửi 23/12/2026:
// - Nền kem đậm, tấm nền kem nhạt bo góc ở giữa; dải mây đỏ uốn lượn ở đáy (2 lớp promo-red-dark / promo-red).
// - Trái (lg+): bao lì xì đỏ nghiêng, số "5%" vàng cỡ lớn (chữ vàng trên đỏ chỉ cho số % lớn, bảng 9.1).
// - Giữa: breadcrumb, H1 chữ hoa đỏ "Khuyến mãi Tết", dòng chữ viết tay "giảm đến 5% hoá đơn",
//   viên thuốc đỏ ghi bậc giảm (thay "Duy nhất ngày 15.1" của mẫu: chưa có ngày áp dụng, Q6), nút Gọi / Zalo.
// - Phải (lg+): cụm 3 ảnh sản phẩm thật xếp so le đứng trên dải mây (thay cụm sản phẩm tách nền của mẫu).
// Hoạ tiết Tết (pháo hoa, đồng xu, nén vàng, lì xì bay, kim tuyến, sao, đèn lồng, mây nhiều lớp) ở TetDecor.tsx;
// không vẽ linh vật rồng. Cụm ảnh chồng nhau, bao lì xì trang trí:
// ngoại lệ 9.5 / RULES R5.13 theo yêu cầu trực tiếp. Chiều cao giữ nguyên (498 / 462 / 416 / 492px).
import Image from "next/image";
import Link from "next/link";
import { Dancing_Script } from "next/font/google";
import type { ImageAsset } from "@/data/types";
import { site, tetPromo } from "@/data/site";
import { categories } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";
import { TetClouds, TetDecor } from "./TetDecor";

// Chữ viết tay cho dòng phụ như "Deal đong đầy" của mẫu; có subset tiếng Việt (REQUIREMENTS 9.2)
const script = Dancing_Script({ subsets: ["latin", "vietnamese"], weight: ["700"], display: "swap" });

type Crumb = { href?: string; label: string };

/** 3 ảnh sản phẩm thật cho cụm bên phải: giường, tủ quần áo, sofa phòng khách */
const PICKS = ["giuong-ngu", "tu-quan-ao", "phong-khach"] as const;
const productShots = PICKS.map((slug) => categories.find((c) => c.slug === slug)?.images[0]).filter(
  (i): i is ImageAsset => Boolean(i),
);
/** Vị trí / cỡ / độ nghiêng từng ảnh trong cụm (trái → phải; ảnh giữa cao nhất, nằm trên cùng) */
/** Mỗi ảnh nổi bồng bềnh lệch nhịp (độ trễ âm để vừa tải đã ở giữa chu kỳ, thời lượng khác nhau để không đồng bộ) */
const SHOT_BOB = [
  { animationDelay: "-1.2s", animationDuration: "6.2s" },
  { animationDelay: "-3.4s", animationDuration: "5.5s" },
  { animationDelay: "-0.4s", animationDuration: "6.8s" },
];
const SHOT_LAYOUT = [
  "left-0 bottom-[6%] h-[62%] -rotate-[5deg] z-10",
  "left-[26%] bottom-[14%] h-[80%] rotate-[2deg] z-20",
  "right-0 bottom-[4%] h-[58%] rotate-[6deg] z-10",
];

export function PromoHero({ crumbs }: { crumbs: Crumb[] }) {
  const [tier1, tier2] = tetPromo.tiers;

  return (
    <section className="relative isolate overflow-hidden bg-cream-200">
      {/* ===== Tấm nền kem nhạt bo góc */}
      <div aria-hidden className="absolute inset-x-3 top-3 bottom-6 -z-20 rounded-[20px] bg-cream-100 sm:inset-x-5 sm:top-5 lg:inset-x-[clamp(20px,3vw,56px)] lg:top-7 lg:rounded-[28px]" />

      {/* ===== Mây đỏ nhiều lớp ở đáy + hoạ tiết Tết (pháo hoa, đồng xu, nén vàng, lì xì bay, kim tuyến, sao, đèn lồng) */}
      <TetClouds className="absolute inset-x-0 bottom-0 -z-10 h-[19%] w-full sm:h-[22%] lg:h-[28%]" />
      <TetDecor />

      {/* ===== Bao lì xì bên trái (desktop). Lớp ngoài: vị trí + hiện dần; lớp trong: nổi bồng bềnh như trên mặt nước
          (.badge-bob, tắt khi prefers-reduced-motion). Độ nghiêng -8deg dùng thuộc tính rotate nên cộng dồn với chuyển động */}
      <div
        aria-hidden
        className="animate-hero-in absolute bottom-[13%] left-[clamp(36px,6vw,150px)] hidden aspect-[3/4] w-[clamp(150px,13vw,230px)] lg:block"
        style={{ animationDelay: "120ms" }}
      >
        <div className="badge-bob relative size-full -rotate-[8deg] overflow-hidden rounded-[10px] bg-promo-red shadow-[0_18px_36px_-20px_rgb(0_0_0/0.5)]">
          {/* Nắp bao: mép dưới lượn sóng như mây, đổ bóng đỏ đậm xuống thân bao (như mẫu) */}
          <svg viewBox="0 0 100 46" preserveAspectRatio="none" className="absolute inset-x-0 top-0 h-[36%] w-full drop-shadow-[0_5px_0_var(--color-promo-red-dark)]">
            <path
              className="fill-promo-red"
              d="M0 0H100V30A8.33 8.33 0 0 1 83.33 30A8.33 8.33 0 0 1 66.67 30A8.33 8.33 0 0 1 50 30A8.33 8.33 0 0 1 33.33 30A8.33 8.33 0 0 1 16.67 30A8.33 8.33 0 0 1 0 30Z"
            />
          </svg>
          <span className="absolute inset-0 grid place-items-center pt-[22%] text-center">
            <span className="leading-none">
              <span className="block text-[13px] font-semibold uppercase tracking-[0.16em] text-white">Giảm đến</span>
              <span className="mt-1 block text-[clamp(52px,4.6vw,78px)] font-extrabold tracking-[-0.03em] text-promo-yellow [paint-order:stroke_fill] [-webkit-text-stroke:4px_white]">
                {tier2.percent}%
              </span>
            </span>
          </span>
        </div>
      </div>

      {/* ===== Cụm ảnh sản phẩm thật bên phải, đứng trên dải mây (desktop) */}
      <div
        aria-hidden
        className="animate-hero-in absolute bottom-[6%] right-[clamp(28px,5vw,130px)] hidden h-[68%] w-[clamp(250px,24vw,420px)] lg:block"
        style={{ animationDelay: "200ms" }}
      >
        {productShots.map((img, i) => (
          <div
            key={img.src}
            className={`badge-bob absolute aspect-[4/5] overflow-hidden rounded-[12px] border-[5px] border-white bg-white shadow-[0_16px_32px_-18px_rgb(0_0_0/0.55)] ${SHOT_LAYOUT[i]}`}
            style={SHOT_BOB[i]}
          >
            <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 14vw, 1px" className="object-cover" />
          </div>
        ))}
      </div>

      <Container className="flex min-h-[498px] flex-col items-center pt-9 pb-[22%] text-center min-[390px]:min-h-[462px] sm:min-h-[416px] sm:pt-10 sm:pb-[11%] lg:min-h-[492px] lg:pt-12 lg:pb-[150px]">
        <nav aria-label="Đường dẫn" className="animate-hero-in">
          <ol className="flex flex-wrap items-center justify-center gap-x-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-wood-700">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {c.href ? (
                  <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-wood-900 hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="inline-flex min-h-11 items-center text-wood-900">
                    {c.label}
                  </span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden className="text-wood-500">/</span>}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="animate-hero-in leading-none" style={{ animationDelay: "60ms" }}>
          {/* Viền trắng dày + bóng đỏ đậm lệch xuống như chữ "ĐÓN LỘC XUÂN" của mẫu */}
          <span
            className="block text-[36px] font-extrabold uppercase tracking-[-0.02em] text-promo-red [paint-order:stroke_fill] [-webkit-text-stroke:6px_white] sm:text-[48px] sm:[-webkit-text-stroke:8px_white] lg:text-[clamp(44px,4.4vw,68px)]"
            style={{ textShadow: "0 4px 0 var(--color-promo-red-dark), 0 10px 18px rgb(0 0 0 / 0.18)" }}
          >
            {tetPromo.title.replace(/ /g, "\u00a0")}
          </span>
          {/* Dòng viết tay (như "Deal đong đầy"): nâu wood-700 để đủ tương phản trên nền kem */}
          <span
            className={`${script.className} -mt-1 block -rotate-[3deg] text-[30px] font-bold text-wood-700 [paint-order:stroke_fill] [-webkit-text-stroke:4px_white] sm:text-[38px] lg:text-[clamp(34px,3.2vw,50px)]`}
          >
            giảm đến {tier2.percent}% hoá&nbsp;đơn
          </span>
        </h1>

        {/* Viên thuốc đỏ: bậc giảm (thay dòng ngày của mẫu, chưa có ngày áp dụng — Q6) */}
        <p
          className="animate-hero-in mt-4 max-w-[34rem] rounded-full border-2 border-white bg-gradient-to-b from-promo-red to-promo-red-dark px-5 py-2.5 text-[15px] font-semibold leading-snug text-white shadow-[0_10px_24px_-14px_rgb(0_0_0/0.6)] sm:px-7 sm:text-[17px] lg:mt-5"
          style={{ animationDelay: "120ms" }}
        >
          {noOrphan(`${tier1.label} giảm ${tier1.percent}%, ${tier2.label.replace(/^Hoá đơn /, "")} giảm ${tier2.percent}%`)}
        </p>

        <div className="animate-hero-in mt-5 flex flex-wrap justify-center gap-2.5 sm:gap-3 lg:mt-6" style={{ animationDelay: "180ms" }}>
          <ButtonLink href={site.phone.tel} size="lg">
            <PhoneIcon className="size-5" /> Gọi nhận ưu đãi
          </ButtonLink>
          <ButtonLink href={site.zalo} variant="outline" size="lg" external>
            <ZaloIcon className="size-5" /> Zalo
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
