import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { ImageAsset } from "@/data/types";
import { Container } from "@/components/ui/Container";
import { noOrphan } from "@/lib/text";

type Crumb = { href?: string; label: string };

type Props = {
  title: string;
  description?: string;
  image?: ImageAsset;
  crumbs: Crumb[];
  /**
   * "image" = ảnh phủ lớp nâu gỗ; "promo" = nền đỏ khuyến mãi (chỉ trang /khuyen-mai);
   * "light" = nền kem, chữ nâu bên trái, ảnh thật tràn sang phải và mờ dần vào nền kem
   */
  tone?: "image" | "promo" | "light";
  /** Vị trí khung ảnh (object-position) cho tone "light" */
  imagePosition?: string;
  /** tone "light": cụm chữ trong tiêu đề được tô đỏ khuyến mãi (chỉ dùng cho nội dung KM, RULES R5.2) */
  promoHighlight?: string;
  /** tone "light": class chiều cao tối thiểu (mặc định bằng banner ảnh cũ) */
  heightClass?: string;
  children?: ReactNode;
};

/** Banner đầu trang con: ảnh thật phủ lớp nâu gỗ, breadcrumb, H1 */
export function PageHero({ title, description, image, crumbs, tone = "image", imagePosition, promoHighlight, heightClass, children }: Props) {
  if (tone === "light") {
    return (
      <LightHero title={title} description={description} image={image} crumbs={crumbs} imagePosition={imagePosition} promoHighlight={promoHighlight} heightClass={heightClass}>
        {children}
      </LightHero>
    );
  }
  const promo = tone === "promo";
  return (
    <section className={`relative isolate overflow-hidden ${promo ? "bg-promo-red" : "bg-wood-900"}`}>
      {image && !promo && (
        <>
          <Image src={image.src} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-wood-900/95 via-wood-900/80 to-wood-900/45" />
        </>
      )}
      <Container className="py-12 sm:py-14 lg:py-20">
        <nav aria-label="Đường dẫn" className="animate-hero-in">
          <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-white/75">
            {crumbs.map((c, i) => (
              <li key={c.label} className="flex items-center gap-1.5">
                {c.href ? (
                  <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-white hover:underline">
                    {c.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="font-semibold text-white">{c.label}</span>
                )}
                {i < crumbs.length - 1 && <span aria-hidden>/</span>}
              </li>
            ))}
          </ol>
        </nav>
        <h1
          className="animate-hero-in mt-4 max-w-3xl text-[32px] font-extrabold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[52px]"
          style={{ animationDelay: "80ms" }}
        >
          {noOrphan(title)}
        </h1>
        {description && (
          <p className="animate-hero-in mt-4 max-w-2xl text-base text-white/85 sm:text-lg" style={{ animationDelay: "160ms" }}>
            {noOrphan(description)}
          </p>
        )}
        {children && (
          <div className="animate-hero-in mt-7" style={{ animationDelay: "240ms" }}>
            {children}
          </div>
        )}
      </Container>
    </section>
  );
}

/**
 * Banner sáng: nền kem, cột chữ trái; ảnh thật chiếm ~68% bên phải, mép trái mờ dần vào nền.
 * Dưới lg: ảnh phủ cả banner, lớp kem mờ dần từ trên xuống để chữ dễ đọc.
 * Chiều cao giữ bằng banner ảnh cũ: 462px mobile, 370px tablet, 432px desktop.
 */
function LightHero({
  title,
  description,
  image,
  crumbs,
  imagePosition = "center",
  promoHighlight,
  heightClass = "min-h-[462px] sm:min-h-[370px] lg:min-h-[432px]",
  children,
}: Omit<Props, "tone">) {
  const at = promoHighlight ? title.indexOf(promoHighlight) : -1;
  return (
    <section className="relative isolate overflow-hidden bg-cream-100">
      {image && (
        <div className="absolute inset-0 -z-10 lg:left-auto lg:w-[68%]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            preload
            sizes="(min-width: 1024px) 68vw, 100vw"
            className="object-cover"
            style={{ objectPosition: imagePosition }}
          />
          {/* Mép ảnh mờ dần vào nền kem: dưới lg phủ từ trên xuống, desktop từ mép trái */}
          <div
            aria-hidden
            className="absolute inset-0 bg-gradient-to-b from-cream-100 via-cream-100/90 to-cream-100/40 sm:bg-gradient-to-r sm:via-cream-100/85 sm:to-cream-100/25 lg:right-auto lg:w-[55%] lg:via-cream-100/70 lg:to-cream-100/0"
          />
        </div>
      )}
      <Container className={`flex flex-col justify-center py-8 ${heightClass}`}>
        <div className="max-w-xl lg:max-w-[min(46%,600px)]">
          <nav aria-label="Đường dẫn" className="animate-hero-in">
            <ol className="flex flex-wrap items-center gap-x-2 text-[13px] font-semibold uppercase tracking-[0.14em] text-wood-700">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-2">
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-11 items-center underline-offset-4 transition hover:text-wood-900 hover:underline">
                      {c.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="inline-flex min-h-11 items-center text-wood-900">{c.label}</span>
                  )}
                  {i < crumbs.length - 1 && <span aria-hidden className="text-wood-500">/</span>}
                </li>
              ))}
            </ol>
          </nav>
          <h1
            className="animate-hero-in mt-1 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-wood-900 sm:text-[40px] lg:text-[clamp(44px,3.6vw,58px)]"
            style={{ animationDelay: "80ms" }}
          >
            {at >= 0 && promoHighlight ? (
              <>
                {title.slice(0, at).trim()}
                {/* Cụm ưu đãi xuống dòng riêng, như dòng giá trị lớn của mẫu */}
                <span className="block">
                  <span className="text-promo-red">{promoHighlight}</span> {title.slice(at + promoHighlight.length).trim()}
                </span>
              </>
            ) : (
              noOrphan(title)
            )}
          </h1>
          {description && (
            <p className="animate-hero-in mt-3 max-w-[34rem] text-base text-foreground/80 sm:text-lg lg:mt-4" style={{ animationDelay: "160ms" }}>
              {noOrphan(description)}
            </p>
          )}
          {children && (
            <div className="animate-hero-in mt-6 lg:mt-7" style={{ animationDelay: "240ms" }}>
              {children}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
