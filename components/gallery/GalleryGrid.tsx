"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { GalleryItem } from "@/data/types";
import { ExpandIcon } from "@/components/ui/Icons";
import { Lightbox } from "./Lightbox";
import { noOrphan } from "@/lib/text";

type Props = {
  items: GalleryItem[];
  /** Số ảnh trên lưới (nên là 9: lưới bento khít đủ hàng). Phần còn lại xem trong lightbox */
  visible?: number;
  /** "bento": ảnh đầu to 2×2 · "grid": các ô đều nhau */
  layout?: "bento" | "grid";
};

/**
 * Lưới ảnh + lightbox (FR-03).
 * bento 9 ảnh: mobile 2 cột (ảnh đầu rộng full) → 1 + 4 hàng; desktop 4 cột → 3 hàng khít.
 */
export function GalleryGrid({ items, visible = 9, layout = "bento" }: Props) {
  const [index, setIndex] = useState<number | null>(null);
  const shown = items.slice(0, visible);
  const rest = items.length - shown.length;

  return (
    <>
      <ul className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 lg:gap-6">
        {shown.map((item, i) => {
          const big = layout === "bento" && i === 0;
          const isLast = rest > 0 && i === shown.length - 1;
          return (
            <li
              key={item.src}
              data-reveal="up"
              style={{ "--reveal-delay": `${(i % 4) * 70}ms` } as CSSProperties}
              className={big ? "col-span-2 aspect-[4/3] lg:row-span-2 lg:aspect-auto" : "aspect-square"}
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                className="press group relative block size-full overflow-hidden rounded-[12px] bg-cream-100"
                aria-label={`Xem lớn: ${item.caption}`}
              >
                <span className="bento-img absolute inset-0">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={big ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                    className="reveal-zoom object-cover"
                  />
                </span>
                <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-wood-900/80 via-wood-900/5 to-transparent" />
                <span className="absolute right-2.5 top-2.5 inline-flex size-9 items-center justify-center rounded-full bg-white/90 text-wood-900 transition-opacity duration-200 [@media(hover:hover)]:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                  <ExpandIcon className="size-4" />
                </span>
                {!isLast && <span className={`absolute inset-x-0 bottom-0 p-3 text-left font-semibold leading-snug text-white sm:p-4 ${big ? "text-base sm:text-lg" : "text-[14px] sm:text-[15px]"}`}>
                  {noOrphan(item.caption)}
                </span>}
                {isLast && (
                  <span className="absolute inset-0 flex flex-col items-center justify-center bg-wood-900/75 text-white">
                    <span className="text-2xl font-extrabold">+{rest}</span>
                    <span className="text-[14px] font-medium">ảnh khác</span>
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </>
  );
}
