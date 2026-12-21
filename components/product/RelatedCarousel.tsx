"use client";
// Dải "Có thể anh/chị cũng thích" trang chi tiết: cuộn ngang theo nấc, nút trước / sau.
// Mobile: 2 thẻ / màn; md: 3; lg: 4.
import { useEffect, useRef, useState } from "react";
import type { Product } from "@/data/types";
import { CatalogCard } from "./CatalogCard";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";

export function RelatedCarousel({ title, products }: { title: string; products: Product[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () =>
      setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const go = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: dir * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  const btn =
    "press grid size-11 place-items-center rounded-full border border-wood-500 bg-white text-wood-900 hover:border-wood-900 hover:bg-cream-100 disabled:cursor-not-allowed disabled:opacity-40";

  return (
    <>
      <div className="mb-7 flex items-end justify-between gap-4 lg:mb-10">
        <h2 className="text-[28px] font-bold leading-[1.18] tracking-[-0.015em] text-wood-900 sm:text-[34px] lg:text-[40px]">{title}</h2>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Xem mẫu trước" className={btn}>
            <ChevronLeftIcon className="size-5" />
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Xem mẫu tiếp" className={btn}>
            <ChevronRightIcon className="size-5" />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        className="no-scrollbar -mx-4 -my-4 grid py-4 snap-x snap-mandatory auto-cols-[calc((100%-14px)/2)] grid-flow-col gap-3.5 overflow-x-auto scroll-px-4 px-4 sm:-mx-6 sm:auto-cols-[calc((100%-16px)/2)] sm:gap-4 sm:scroll-px-6 sm:px-6 md:auto-cols-[calc((100%-32px)/3)] lg:mx-0 lg:auto-cols-[calc((100%-72px)/4)] lg:gap-6 lg:scroll-px-0 lg:px-0"
      >
        {products.map((p, i) => (
          <li key={p.slug} className="snap-start">
            <CatalogCard product={p} index={i} />
          </li>
        ))}
      </ul>
    </>
  );
}
