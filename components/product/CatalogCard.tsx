import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { getCategory } from "@/data/products";
import type { Product } from "@/data/types";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { formatVND } from "@/lib/format";
import { noOrphan } from "@/lib/text";

/**
 * Thẻ sản phẩm trang /san-pham (bố cục theo ảnh mẫu): ảnh dọc bo góc nền kem, tên (giá chỉ khi có giá thật);
 * dưới tên = danh mục; cuối thẻ = nút "Xem chi tiết" rộng hết thẻ. Cả thẻ bấm được tới trang chi tiết.
 * Mẫu có sao đánh giá + nút giỏ hàng: không làm (không có đánh giá thật từng mẫu; giỏ hàng ngoài phạm vi 8.3).
 */
export function CatalogCard({ product, index = 0 }: { product: Product; index?: number }) {
  const cover = product.images[0];
  return (
    <article
      data-reveal="up"
      style={{ "--reveal-delay": `${(index % 4) * 70}ms` } as CSSProperties}
      className="lift group relative flex flex-col rounded-[12px]"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] border border-line bg-cream-200 group-focus-within:border-wood-500">
        <div className="bento-img absolute inset-0">
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(min-width: 1536px) 320px, (min-width: 1024px) 20vw, (min-width: 768px) 25vw, 50vw"
            className="object-cover"
          />
        </div>
      </div>

      {/* Phần chữ dưới ảnh: đệm nhẹ hai bên */}
      <div className="flex flex-1 flex-col px-1.5 pb-3 pt-3 sm:px-2 sm:pb-3.5">
        <h3 className="text-[15px] font-bold leading-snug text-wood-900 sm:text-base">
          <Link
            href={`/san-pham/${product.slug}`}
            className="after:absolute after:inset-0 after:rounded-[12px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:outline-offset-4 focus-visible:after:outline-wood-700"
          >
            {noOrphan(product.name)}
          </Link>
        </h3>
        {/* Chỉ hiện giá khi có giá thật (không hiện "Liên hệ báo giá" trên thẻ) */}
        {product.price && <p className="mt-1 text-[14px] font-semibold text-wood-700 sm:text-[15px]">{formatVND(product.price)}</p>}

        <p className="mt-1 text-[13px] text-muted">{getCategory(product.category).shortName}</p>

        <div className="mt-auto pt-3">
          {/* Cả thẻ đã là link tới trang chi tiết (lớp phủ của tiêu đề) → nút này chỉ là gợi ý thị giác */}
          <span
            aria-hidden
            className="flex min-h-10 w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-wood-500 bg-white px-3.5 text-[14px] font-semibold text-wood-900 transition-colors group-hover:border-wood-900 group-hover:bg-wood-900 group-hover:text-white"
          >
            Xem chi tiết
            <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
}
