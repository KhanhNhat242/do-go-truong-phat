import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { PENDING, tetPromo } from "@/data/site";
import { getCategory } from "@/data/products";
import type { Product } from "@/data/types";
import { formatVND } from "@/lib/format";
import { noOrphan } from "@/lib/text";

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const cover = product.images[0];
  return (
    <article
      data-reveal="up"
      style={{ "--reveal-delay": `${(index % 4) * 80}ms` } as CSSProperties}
      className="lift group relative flex flex-col overflow-hidden rounded-[12px] border border-line bg-white focus-within:border-wood-500"
    >
      <div className="relative aspect-[4/3.4] overflow-hidden bg-cream-100">
        <div className="bento-img absolute inset-0">
        <Image
          src={cover.src}
          alt={cover.alt}
          fill
          sizes="(min-width: 1536px) 380px, (min-width: 1024px) 25vw, (min-width: 640px) 50vw, 50vw"
          className="reveal-zoom object-cover"
        />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-3.5 sm:p-5">
        <h3 className="text-base font-bold leading-snug text-wood-900 sm:text-lg">
          <Link href={`/san-pham/${product.slug}`} className="after:absolute after:inset-0 after:rounded-[12px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:-outline-offset-3 focus-visible:after:outline-wood-700">
            {noOrphan(product.name)}
          </Link>
        </h3>
        <p className="mt-1 text-[14px] text-muted">{noOrphan(getCategory(product.category).shortName)}</p>
        {/* Mobile + tablet (< 1024px): ẩn dòng giá / trả góp cho thẻ gọn (yêu cầu chủ dự án 21/12/2026) */}
        <p className="mt-auto hidden flex-col gap-0.5 pt-3 lg:flex lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-2">
          <span className="text-base font-bold text-wood-900">
            {product.price ? formatVND(product.price) : PENDING.price}
          </span>
          {product.installment && (
            <span className="whitespace-nowrap text-[14px] text-muted"><span aria-hidden className="hidden lg:inline">· </span>{tetPromo.installment}</span>
          )}
        </p>
      </div>
    </article>
  );
}
