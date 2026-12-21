"use client";

import Image from "next/image";
import { useState } from "react";
import type { ImageAsset } from "@/data/types";
import { ExpandIcon } from "@/components/ui/Icons";
import { Lightbox } from "@/components/gallery/Lightbox";

/** Gallery ảnh trang chi tiết (FR-05): ảnh chính + ảnh nhỏ + phóng lớn */
/** badge: nhãn góc trên trái ảnh chính (vd "Nổi bật"), chỉ khi có dữ liệu thật */
export function ProductGallery({ images, name, badge }: { images: ImageAsset[]; name: string; badge?: string }) {
  const [active, setActive] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const items = images.map((img, i) => ({ ...img, caption: `${name} – ảnh ${i + 1}/${images.length}` }));
  const current = images[active];

  return (
    <div className="lg:sticky lg:top-24">
      <button
        type="button"
        onClick={() => setLightbox(active)}
        className="press group relative block aspect-square w-full overflow-hidden rounded-[12px] border border-line bg-cream-200"
        aria-label="Xem ảnh lớn"
      >
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          preload
          sizes="(min-width: 1024px) 55vw, 100vw"
          className="lightbox-fade object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
        {badge && (
          <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1 text-[13px] font-semibold text-wood-900">{badge}</span>
        )}
        <span className="absolute bottom-3 right-3 inline-flex min-h-10 items-center gap-2 rounded-full bg-white/95 px-4 text-[14px] font-semibold text-wood-900">
          <ExpandIcon className="size-4" /> Phóng to
        </span>
      </button>

      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2.5 sm:mt-4 sm:gap-3">
          {images.map((img, i) => (
            <button
              key={img.src}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Ảnh ${i + 1}`}
              aria-current={i === active}
              className={`relative aspect-square overflow-hidden rounded-[10px] border-2 bg-cream-200 press ${
                i === active ? "border-wood-900" : "border-transparent opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img.src} alt="" fill sizes="(min-width: 1024px) 12vw, 25vw" className="object-cover" />
            </button>
          ))}
        </div>
      )}

      <Lightbox items={items} index={lightbox} onClose={() => setLightbox(null)} onChange={setLightbox} />
    </div>
  );
}
