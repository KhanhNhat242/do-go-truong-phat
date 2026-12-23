"use client";
// FR-03 — Ảnh giao hàng thực tế dạng cụm ảnh scrapbook (theo ảnh mẫu, yêu cầu chủ dự án 23/12/2026).
// lg+: khung tỉ lệ 1000 : 620, mỗi ảnh đặt tuyệt đối theo toạ độ đo từ mẫu (đơn vị = 1/1000 bề ngang).
//   Tiêu đề section nằm trong khoảng trống phía trên giữa, đoạn mô tả ở góc trên trái, vài chú thích nhỏ đặt sát
//   bên ngoài ảnh (không phủ chữ lên ảnh). Cỡ chữ theo bề ngang khung (container query, đơn vị cqw).
//   Khung có 11 ô; ảnh thứ 12 (nếu có) chỉ ở lưới nhỏ và trong lightbox.
// < lg: tiêu đề + mô tả phía trên, lưới 3 cột (sm: 4 cột) ảnh vuông, 12 ảnh khít.
// Bấm ảnh để xem lớn (Lightbox dùng chung, duyệt được cả 12 ảnh).
import Image from "next/image";
import { useState, type CSSProperties, type ReactNode } from "react";
import type { GalleryItem } from "@/data/types";
import { noOrphan } from "@/lib/text";
import { Lightbox } from "./Lightbox";

/** Khung toạ độ: rộng 1000, cao 620 */
const FW = 1000;
const FH = 620;

type Box = [x: number, y: number, w: number, h: number];

/** Chú thích nhỏ đặt ngay trên / dưới ảnh (căn trái theo ảnh) */
type Slot = { box: Box; caption?: "above" | "below" };

/**
 * 11 ô theo ảnh mẫu (đọc từ trái sang phải). Ô dọc cho ảnh dọc, ô ngang / gần vuông cho ảnh ngang.
 * Thứ tự ảnh tương ứng ở data/site.ts → deliveryCollage.
 */
const SLOTS: Slot[] = [
  { box: [160, 0, 135, 135] }, //                   nhỏ trên trái
  { box: [305, 0, 165, 255] }, //                   dọc cột 2
  { box: [40, 150, 255, 410], caption: "below" }, // dọc lớn bên trái
  { box: [305, 268, 165, 127] }, //                 ngang nhỏ giữa
  { box: [485, 150, 345, 245] }, //                 ngang lớn giữa
  { box: [845, 290, 125, 105], caption: "above" }, // nhỏ bên phải
  { box: [845, 0, 155, 245] }, //                   dọc góc trên phải
  { box: [305, 408, 235, 180] }, //                 ngang dưới giữa
  { box: [552, 408, 150, 212] }, //                 dọc dưới
  { box: [702, 408, 170, 130], caption: "below" }, // ngang dưới phải (sát ô dọc bên trái)
  { box: [885, 408, 115, 170] }, //                 dọc góc dưới phải
];

/** Khoảng trống cho tiêu đề và đoạn mô tả (lg+) */
const TITLE_BOX: Box = [485, 8, 345, 132];
const DESC_BOX: Box = [0, 0, 148, 135];

const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(3)}%`;
const place = ([x, y, w, h]: Box) =>
  ({ "--x": pct(x, FW), "--y": pct(y, FH), "--w": pct(w, FW), "--h": pct(h, FH) }) as CSSProperties;
/** Áp toạ độ từ lg trở lên */
const PLACED = "lg:absolute lg:left-(--x) lg:top-(--y) lg:w-(--w) lg:h-(--h)";
const CAPTION = "text-[clamp(13px,1.2cqw,16px)] font-semibold lowercase tracking-[0.02em] text-wood-900";

export function CollageGallery({
  items,
  title,
  description,
}: {
  items: GalleryItem[];
  /** Tiêu đề section (h2), ở lg+ đặt vào khoảng trống của cụm ảnh */
  title: ReactNode;
  description: string;
}) {
  const [index, setIndex] = useState<number | null>(null);

  return (
    <div className="@container relative lg:aspect-[1000/620]">
      {/* Tiêu đề + mô tả: < lg nằm trên lưới; lg+ đặt vào khoảng trống của khung */}
      <div data-reveal="up" className={PLACED} style={place(TITLE_BOX)}>
        {title}
      </div>
      <p
        className={`mt-5 max-w-sm text-base text-muted lg:mt-0 lg:flex lg:max-w-none lg:items-end lg:justify-end lg:text-right lg:text-[clamp(13px,1.2cqw,16px)] ${PLACED}`}
        style={place(DESC_BOX)}
      >
        <span>{noOrphan(description)}</span>
      </p>

      <ul className="mt-8 grid grid-cols-3 gap-1.5 sm:grid-cols-4 lg:mt-0 lg:block">
        {items.map((item, i) => {
          const slot = SLOTS[i];
          return (
            <li
              key={item.src}
              data-reveal="zoom"
              style={{ ...(slot ? place(slot.box) : {}), "--reveal-delay": `${(i % 6) * 60}ms` } as CSSProperties}
              className={`relative aspect-square lg:aspect-auto ${slot ? PLACED : "lg:hidden"}`}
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
                    sizes={
                      slot
                        ? `(min-width: 1024px) ${Math.round((slot.box[2] / FW) * 100)}vw, (min-width: 640px) 25vw, 33vw`
                        : "(min-width: 640px) 25vw, 33vw"
                    }
                    className="reveal-zoom object-cover"
                  />
                </span>
              </button>
              {/* Chú thích nhỏ đặt sát bên ngoài ảnh (lg+) */}
              {slot?.caption && (
                <span
                  aria-hidden
                  className={`absolute left-0 hidden whitespace-nowrap lg:block ${CAPTION} ${
                    slot.caption === "above" ? "bottom-full mb-[0.6cqw]" : "top-full mt-[0.6cqw]"
                  }`}
                >
                  {item.caption}
                </span>
              )}
            </li>
          );
        })}
      </ul>
      <Lightbox items={items} index={index} onClose={() => setIndex(null)} onChange={setIndex} />
    </div>
  );
}
