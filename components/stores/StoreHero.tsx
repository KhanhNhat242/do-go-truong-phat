// Banner đầu trang /cua-hang (FR-04, REQUIREMENTS mục 10). Bố cục theo ảnh mẫu chủ dự án gửi 23/12/2026:
// - Nền là lưới 2×2 ảnh thật (mặt tiền, showroom, khu trưng bày, xe hàng trước cửa hàng), ngăn bằng khe trắng mảnh.
// - Giữa: vòng tròn trắng lớn (tràn quá mép trên / dưới) có vòng chấm bao ngoài, chứa breadcrumb, H1 2 tầng
//   ("2 cửa hàng" chữ mảnh cỡ lớn như "HIROBIRO", dòng địa danh như "series"), mô tả, nút Gọi / Zalo.
// - lg+: 3 ảnh sản phẩm thật nhỏ, viền trắng, nghiêng nhẹ, đặt sát mép vòng tròn (thay đồ tách nền của mẫu:
//   kho không có ảnh tách nền, không tạo ảnh mới — R6.6).
// - Đáy: dải sóng trắng nối sang section trắng bên dưới. Không làm dải sọc xéo của mẫu (hoạ tiết, 9.5).
// Ngoại lệ 9.5 / RULES R5.13 (ảnh nổi, vòng chấm trang trí) theo yêu cầu trực tiếp.
// Chiều cao giữ nguyên banner cũ: 462px mobile, 370px tablet, 432px desktop.
import Image from "next/image";
import Link from "next/link";
import { banners, deliveryGallery, site, stats, stores } from "@/data/site";
import { categories } from "@/data/products";
import type { ImageAsset } from "@/data/types";
import { ButtonLink } from "@/components/ui/Button";
import { PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

type Crumb = { href?: string; label: string };

/** 4 ô nền: trái trên, phải trên, trái dưới, phải dưới */
const TILES: ImageAsset[] = [
  banners.storefront,
  banners.showroom,
  banners.workshop,
  deliveryGallery.find((d) => d.src.includes("hang-xuat-tu-cua-hang")) ?? deliveryGallery[0],
];

/** 3 ảnh sản phẩm nhỏ quanh vòng tròn (desktop) */
const SHOTS = (["tu-quan-ao", "phong-an", "giuong-ngu"] as const)
  .map((slug) => categories.find((c) => c.slug === slug)?.images[0])
  .filter((i): i is ImageAsset => Boolean(i));
/** Nhịp bồng bềnh từng ảnh: độ trễ âm để vừa tải đã ở giữa chu kỳ, thời lượng khác nhau để không đồng bộ */
const SHOT_BOB = [
  { animationDelay: "-1.2s", animationDuration: "6.2s" },
  { animationDelay: "-3.4s", animationDuration: "5.5s" },
  { animationDelay: "-0.4s", animationDuration: "6.8s" },
];
const SHOT_POS = [
  "left-[calc(50%-352px)] top-[9%] h-[150px] w-[120px] -rotate-[6deg]",
  "left-[calc(50%+236px)] top-[34%] h-[150px] w-[124px] rotate-[5deg]",
  "left-[calc(50%-350px)] bottom-[12%] h-[112px] w-[150px] rotate-[3deg]",
];

export function StoreHero({ crumbs }: { crumbs: Crumb[] }) {
  // "Long Xuyên & Châu Đốc": tên thành phố từ data, mỗi địa danh không bị ngắt dòng giữa chừng
  const places = stores.map((s) => s.city.split(",")[0].trim().replace(/ /g, "\u00a0")).join(" & ");
  return (
    <section className="relative isolate overflow-hidden bg-white">
      {/* ===== Lưới 2×2 ảnh thật */}
      <div aria-hidden className="absolute inset-0 -z-20 grid grid-cols-2 grid-rows-2 gap-[3px] bg-white">
        {TILES.map((t, i) => (
          <div key={t.src} className="relative overflow-hidden">
            <Image src={t.src} alt="" fill preload={i < 2} sizes="50vw" className="object-cover" />
          </div>
        ))}
      </div>

      {/* ===== Ảnh sản phẩm nhỏ sát mép vòng tròn (desktop). Lớp ngoài: vị trí, cỡ, độ nghiêng + hiện dần lúc tải;
          lớp trong: nổi bồng bềnh như trên mặt nước (.badge-bob, mỗi ảnh lệch nhịp; tắt khi prefers-reduced-motion) */}
      {SHOTS.map((img, i) => (
        <div
          key={img.src}
          aria-hidden
          className={`animate-hero-in absolute z-10 hidden lg:block ${SHOT_POS[i]}`}
          style={{ animationDelay: `${200 + i * 60}ms` }}
        >
          <div
            className="badge-bob relative size-full overflow-hidden rounded-[8px] border-4 border-white bg-white shadow-[0_14px_28px_-16px_rgb(0_0_0/0.55)]"
            style={SHOT_BOB[i]}
          >
            <Image src={img.src} alt="" fill sizes="150px" className="object-cover" />
          </div>
        </div>
      ))}

      {/* ===== Dải sóng trắng ở đáy */}
      <svg aria-hidden viewBox="0 0 1200 60" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 z-0 h-[26px] w-full sm:h-[34px] lg:h-[42px]">
        <path className="fill-white" d="M0 60V30C150 6 300 4 450 22C600 40 760 48 900 30C1020 14 1110 12 1200 22V60Z" />
      </svg>

      <div className="relative z-0 flex min-h-[462px] items-center justify-center sm:min-h-[370px] lg:min-h-[432px]">
        {/* Vòng tròn trắng + vòng chấm bao ngoài; tràn quá mép trên/dưới như mẫu */}
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 size-[min(124vw,470px)] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dotted border-wood-300 sm:size-[430px] lg:size-[524px]"
        />
        <div
          aria-hidden
          className="absolute top-1/2 left-1/2 size-[min(116vw,440px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white sm:size-[400px] lg:size-[492px]"
        />

        <div className="relative flex max-w-[330px] flex-col items-center px-2 py-8 text-center sm:max-w-[360px] lg:max-w-[400px]">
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
          <h1 className="animate-hero-in text-wood-900" style={{ animationDelay: "80ms" }}>
            {/* Cỡ chữ vừa trong cột chữ (≈ 290 / 330 / 380px) để không tràn ra mép vòng tròn, không bị ảnh nhỏ đè */}
            <span className="block whitespace-nowrap text-[38px] font-light uppercase leading-none tracking-[0.04em] sm:text-[44px] lg:text-[50px]">
              {stats.storeCount}&nbsp;cửa&nbsp;hàng
            </span>
            <span className="mt-2 block text-[22px] font-semibold leading-tight tracking-[0.01em] sm:text-[24px] lg:text-[28px]">
              tại {places}
            </span>
          </h1>
          <p className="animate-hero-in mt-3 text-base text-foreground/80" style={{ animationDelay: "160ms" }}>
            {noOrphan("Ghé xem hàng trực tiếp, hoặc gọi trước để được tư vấn mẫu và giao tận nhà.")}
          </p>
          <div className="animate-hero-in mt-5 flex flex-wrap justify-center gap-2.5" style={{ animationDelay: "240ms" }}>
            <ButtonLink href={site.phone.tel}>
              <PhoneIcon className="size-[18px]" /> {site.phone.display}
            </ButtonLink>
            <ButtonLink href={site.zalo} variant="outline">
              <ZaloIcon className="size-5" /> Zalo
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
