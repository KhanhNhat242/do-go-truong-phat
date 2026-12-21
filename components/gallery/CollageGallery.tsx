"use client";
// FR-03 — Ảnh giao hàng thực tế dạng cụm ảnh so le (theo ảnh mẫu tạp chí, yêu cầu chủ dự án 21/12/2026).
// sm+: lưới 24 cột × 20 hàng giữ tỉ lệ khung; mỗi ảnh chiếm một ô chữ nhật riêng, xếp bậc thang, khe mảnh.
// mobile: lưới 3 cột ảnh vuông (12 ảnh = 4 hàng khít).
// Bấm ảnh để xem lớn (Lightbox dùng chung). Số thứ tự + chú thích chỉ hiện trên ô đủ lớn.
import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { GalleryItem } from "@/data/types";
import { noOrphan } from "@/lib/text";
import { Lightbox } from "./Lightbox";

type Slot = {
  /** Vị trí trong lưới 24 × 20: [cột bắt đầu, số cột, hàng bắt đầu, số hàng] */
  area: [number, number, number, number];
  /** Ô đủ lớn để hiện số thứ tự + chú thích */
  label?: boolean;
};

/**
 * 12 ô theo ảnh mẫu, thứ tự đọc từ trái sang phải. Ô dọc dành cho ảnh dọc, ô ngang cho ảnh ngang.
 * Khung lưới rộng : cao = 620 : 480 (đo từ mẫu).
 */
const SLOTS: Slot[] = [
  { area: [1, 3, 6, 3] }, //          ô nhỏ bên trái
  { area: [4, 6, 1, 8], label: true }, // ô dọc lớn trên
  { area: [5, 5, 9, 7], label: true }, // ô dọc dưới
  { area: [10, 3, 2, 3] }, //         ô nhỏ trên cùng
  { area: [10, 6, 5, 7], label: true }, // ô lớn giữa
  { area: [10, 5, 12, 5], label: true }, // ô dưới giữa
  { area: [16, 3, 3, 3] }, //         ô nhỏ
  { area: [16, 4, 6, 6], label: true }, // ô dọc
  { area: [20, 5, 8, 4], label: true }, // ô ngang phải
  { area: [15, 4, 12, 7], label: true }, // ô dọc dưới
  { area: [19, 4, 12, 5], label: true }, // ô dưới phải
  { area: [19, 3, 17, 4] }, //        ô nhỏ cuối
];

export function CollageGallery({ items }: { items: GalleryItem[] }) {
  const [index, setIndex] = useState<number | null>(null);
  const shown = items.slice(0, SLOTS.length);

  return (
    <>
      <ul className="grid grid-cols-3 gap-1.5 sm:aspect-[620/480] sm:grid-cols-[repeat(24,minmax(0,1fr))] sm:grid-rows-[repeat(20,minmax(0,1fr))] sm:gap-1.5 lg:gap-2">
        {shown.map((item, i) => {
          const { area, label } = SLOTS[i];
          const [col, cols, row, rows] = area;
          return (
            <li
              key={item.src}
              data-reveal="zoom"
              style={
                {
                  "--reveal-delay": `${(i % 6) * 60}ms`,
                  "--c": `${col} / span ${cols}`,
                  "--r": `${row} / span ${rows}`,
                } as CSSProperties
              }
              className="aspect-square sm:aspect-auto sm:[grid-column:var(--c)] sm:[grid-row:var(--r)]"
            >
              <button
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Xem lớn: ${item.caption}`}
                className="press group relative block size-full overflow-hidden bg-cream-100"
              >
                <span className="bento-img absolute inset-0">
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes={`(min-width: 1024px) ${Math.round((cols / 24) * 62)}vw, (min-width: 640px) ${Math.round((cols / 24) * 100)}vw, 33vw`}
                    className="reveal-zoom object-cover"
                  />
                </span>
                {label && (
                  <>
                    <span aria-hidden className="absolute inset-0 hidden bg-gradient-to-t from-wood-900/75 via-wood-900/0 to-transparent sm:block" />
                    <span className="absolute inset-x-0 bottom-0 hidden p-2.5 text-left text-white sm:block lg:p-3">

                      <span className="mt-1 hidden text-[13px] font-medium italic leading-snug md:block lg:hidden xl:block xl:text-[14px]">
                        {noOrphan(item.caption)}
                      </span>
                    </span>
                  </>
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
