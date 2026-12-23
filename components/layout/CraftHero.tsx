// Banner đầu trang /dong-do-theo-yeu-cau (FR-01, REQUIREMENTS mục 10). Bố cục theo ảnh mẫu chủ dự án gửi 23/12/2026 (mẫu thứ hai):
// - Desktop (lg+): cụm chữ bên trái, căn trái: breadcrumb chữ hoa nhỏ, H1 chữ hoa lớn, mô tả, nút; hàng nút tròn
//   Facebook / Zalo / Gọi bên dưới (từ xl). Ảnh thật bên phải, mép trái cắt chéo (60% ở mép trên → 44% ở mép dưới),
//   viền trắng chạy dọc mép chéo. Con dấu tròn răng cưa nằm trên mép chéo phía dưới (từ xl, USP thật
//   "Bảo hành đến 5 năm", không phải % giảm giá). Nền kem với dải be bo tròn chạy xéo song song mép ảnh, sau cụm chữ.
// - Dưới lg: ảnh làm nền sau chữ, phủ kem mờ dần (như banner cũ) để giữ chiều cao cũ và đủ chỗ cho chữ.
// - Chiều cao giữ nguyên banner cũ: 462px mobile, 370px tablet, 432px desktop.
// Ngoại lệ 9.5 / RULES R5.13 (dải trang trí, con dấu trên ảnh hero) theo yêu cầu trực tiếp của chủ dự án.
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/data/types";
import { site, stats } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { FacebookIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

type Crumb = { href?: string; label: string };

type Props = {
  title: string;
  description?: string;
  image: ImageAsset;
  crumbs: Crumb[];
  imagePosition?: string;
  children?: ReactNode;
};

/** Hình con dấu răng cưa: 18 răng, bán kính xen kẽ 50% / 44% */
const SEAL = (() => {
  const n = 36;
  const pts: string[] = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 === 0 ? 50 : 44;
    pts.push(`${(50 + r * Math.cos(a)).toFixed(2)}% ${(50 + r * Math.sin(a)).toFixed(2)}%`);
  }
  return `polygon(${pts.join(",")})`;
})();

/** Mép trái ảnh: 60% ở mép trên → 44% ở mép dưới. Lớp trắng phía sau rộng hơn ~14px tạo viền trắng chạy dọc mép chéo */
const CLIP_IMAGE = "polygon(60% 0,100% 0,100% 100%,44% 100%)";
const CLIP_WHITE = "polygon(calc(60% - 14px) 0,100% 0,100% 100%,calc(44% - 14px) 100%)";

const socialBtn =
  "press grid size-11 place-items-center rounded-full bg-cream-200 text-wood-900 transition hover:bg-wood-300";

/** Dải be bo tròn chạy xéo (song song với mép chéo ảnh) */
const band = "pointer-events-none absolute hidden rounded-full lg:block";

export function CraftHero({ title, description, image, crumbs, imagePosition = "center", children }: Props) {
  // Con dấu: "Bảo hành đến" dòng nhỏ, "5 năm" dòng lớn (2 chữ cuối nối bằng khoảng trắng không ngắt, R5.8)
  const seal = stats.warranty.split(" ");
  return (
    <section className="relative isolate overflow-hidden bg-cream-100">
      {/* ===== Dải be trang trí sau cụm chữ (desktop) — song song mép chéo của ảnh */}
      <div aria-hidden className="absolute inset-0 -z-20 hidden lg:block">
        <span className={`${band} -top-[40%] left-[14%] h-[120%] w-[17%] rotate-[28deg] bg-cream-200`} />
        <span className={`${band} -bottom-[55%] left-[30%] h-[120%] w-[11%] rotate-[28deg] bg-wood-300/30`} />
        <span className={`${band} -left-[6%] -top-[30%] h-[80%] w-[7%] rotate-[28deg] bg-wood-300/20`} />
      </div>

      {/* ===== Ảnh: dưới lg làm nền sau chữ; lg+ chiếm phần phải, mép trái cắt chéo */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden bg-white lg:block" style={{ clipPath: CLIP_WHITE }} />
      <div className="absolute inset-0 -z-10 lg:[clip-path:var(--clip)]" style={{ ["--clip" as string]: CLIP_IMAGE }}>
        {/* lg+: khung ảnh chỉ phủ 56% bên phải (phần chứa vùng cắt) để chọn khung hình đúng chỗ */}
        <div className="absolute inset-0 lg:left-[44%]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 56vw, 100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
        </div>
        {/* Dưới lg: phủ kem để chữ đủ tương phản */}
        <div
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-100/90 to-cream-100/45 sm:bg-gradient-to-r sm:via-cream-100/85 sm:to-cream-100/30 lg:hidden"
        />
      </div>

      {/* ===== Con dấu "Bảo hành đến 5 năm" trên mép chéo ảnh, phía dưới (từ xl, dưới mốc này chạm cụm nút).
          Lớp ngoài: vị trí + hiện dần lúc tải; lớp trong: nổi bồng bềnh như trên mặt nước (.badge-bob — nhấp nhô,
          nghiêng qua lại, dạt ngang rất nhẹ; tắt khi prefers-reduced-motion, xem globals.css) */}
      <div
        aria-hidden
        className="animate-hero-in absolute left-[calc(48.5%-68px)] top-[calc(72%-68px)] hidden size-[136px] xl:block"
        style={{ animationDelay: "200ms" }}
      >
        <div className="badge-bob grid size-full place-items-center bg-wood-900 text-center text-white" style={{ clipPath: SEAL }}>
          <span className="block px-4 leading-tight">
            <span className="block text-[13px] font-semibold uppercase tracking-[0.08em]">{seal.slice(0, -2).join(" ")}</span>
            <span className="block text-[28px] font-extrabold">{seal.slice(-2).join("\u00a0")}</span>
          </span>
        </div>
      </div>

      <Container className="flex min-h-[462px] flex-col justify-center py-8 sm:min-h-[370px] lg:min-h-[432px] lg:py-7">
        <div className="max-w-xl lg:max-w-[42%]">
          <nav aria-label="Đường dẫn" className="animate-hero-in">
            <ol className="flex flex-wrap items-center gap-x-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-wood-700">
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
          <h1
            className="animate-hero-in mt-1 text-[32px] font-extrabold uppercase leading-[1.1] tracking-[-0.02em] text-wood-900 sm:text-[40px] lg:text-[clamp(34px,3.2vw,52px)]"
            style={{ animationDelay: "80ms" }}
          >
            {noOrphan(title)}
          </h1>
          {description && (
            <p className="animate-hero-in mt-3 max-w-[34rem] text-base text-foreground/80 sm:text-lg lg:max-w-[30rem]" style={{ animationDelay: "160ms" }}>
              {noOrphan(description)}
            </p>
          )}
          {children && (
            <div className="animate-hero-in mt-6" style={{ animationDelay: "240ms" }}>
              {children}
            </div>
          )}
          {/* Hàng nút tròn liên hệ như hàng icon mạng xã hội góc dưới trái của mẫu (từ xl; 1024–1279px không đủ chiều cao) */}
          <ul className="animate-hero-in mt-5 hidden gap-2.5 xl:flex" style={{ animationDelay: "300ms" }}>
            <li>
              <a href={site.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook Đồ Gỗ Trường Phát" className={socialBtn}>
                <FacebookIcon className="size-5" />
              </a>
            </li>
            <li>
              <a href={site.zalo} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo" className={socialBtn}>
                <ZaloIcon className="size-5" />
              </a>
            </li>
            <li>
              <a href={site.phone.tel} aria-label={`Gọi ${site.phone.display}`} className={socialBtn}>
                <PhoneIcon className="size-5" />
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
