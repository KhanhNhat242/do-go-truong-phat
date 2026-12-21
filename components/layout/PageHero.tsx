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
  /** "promo" = nền đỏ khuyến mãi (chỉ dùng cho trang /khuyen-mai) */
  tone?: "image" | "promo";
  children?: ReactNode;
};

/** Banner đầu trang con: ảnh thật phủ lớp nâu gỗ, breadcrumb, H1 */
export function PageHero({ title, description, image, crumbs, tone = "image", children }: Props) {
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
