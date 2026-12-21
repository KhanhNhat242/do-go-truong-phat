"use client";
// Trang chủ – Section 3: danh mục (REQUIREMENTS 5.1, 9.4). Phần client của CategoryGrid.
// Section ghim (sticky) khi cuộn: mỗi nấc cuộn kích hoạt danh mục kế tiếp.
// Desktop: dải 3 ảnh nhỏ là hàng chờ các danh mục kế tiếp (ảnh ngoài cùng bên phải = danh mục tiếp theo).
//   Cuộn xuống: dải trượt trái → phải một ô; ảnh ngoài cùng bên phải bay sang vị trí ảnh lớn và
//   phóng to tới đúng kích thước ảnh lớn, trở thành danh mục đang chọn. Cuộn lên: chạy ngược lại.
//   (Kỹ thuật FLIP: đo vị trí trước/sau khi đổi trạng thái rồi chạy Web Animations API.)
// Mobile / nhảy nhiều nấc: ảnh lớn trượt vào rồi phóng to (CSS .cat-anim).
// prefers-reduced-motion: đổi ngay, không chuyển động.
import { useCallback, useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import type { CategorySlug, ImageAsset } from "@/data/types";
import { Container } from "@/components/ui/Container";
import { ArrowRightIcon, ChevronLeftIcon, ChevronRightIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

export type ShowcaseItem = {
  slug: CategorySlug;
  name: string;
  description: string;
  count: number;
  href: string;
  image: ImageAsset;
};

const pad = (n: number) => String(n).padStart(2, "0");

/** Quãng cuộn cho mỗi danh mục, tính theo chiều cao màn hình */
const STEP_SVH = 55;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const FLY_MS = 900;
const STRIP_MS = 750;
const BIG_SIZES = "(min-width: 1024px) 36vw, 100vw";

/** Hàng chờ (trái → phải): ..., active+2, active+1. Vòng lại đầu danh sách khi tới cuối. */
function queueOf(active: number, n: number) {
  const k = Math.min(3, n - 1);
  return Array.from({ length: k }, (_, j) => (active + k - j) % n);
}

export function CategoryShowcase({ items }: { items: ShowcaseItem[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  /** Ảnh đang hiện ở ô lớn (khi bay lên, ô lớn giữ ảnh cũ tới lúc ảnh bay hạ cánh) */
  const [big, setBig] = useState(0);
  /** Ô lớn có chạy hiệu ứng trượt-vào của CSS không (mobile / nhảy nhiều nấc) */
  const [bigAnim, setBigAnim] = useState(false);

  const outerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const bigRef = useRef<HTMLDivElement>(null);
  const stripRef = useRef<HTMLUListElement>(null);
  const flyerRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef(0);
  const cleanupRef = useRef<(() => void) | null>(null);

  const metrics = useCallback(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return null;
    const rect = outer.getBoundingClientRect();
    const stickyTop = parseFloat(getComputedStyle(inner).top) || 0;
    const distance = Math.max(1, rect.height - inner.offsetHeight);
    return { rect, stickyTop, distance };
  }, []);

  /** Đổi danh mục kèm hiệu ứng. Chạy trong handler cuộn (không phải effect). */
  const transitionTo = useCallback(
    (to: number) => {
      const from = activeRef.current;
      if (to === from) return;
      activeRef.current = to;

      // Hiệu ứng trước còn chạy → dừng ngay, đưa về trạng thái cuối
      cleanupRef.current?.();

      const strip = stripRef.current;
      const bigBox = bigRef.current;
      const flyer = flyerRef.current;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const desktop = window.matchMedia("(min-width: 1024px)").matches;
      const step = to - from;
      const canFly = desktop && !reduce && Math.abs(step) === 1 && strip && bigBox && flyer && strip.children.length > 0;

      if (!canFly) {
        setActive(to);
        setBig(to);
        setBigAnim(!reduce);
        return;
      }

      const forward = step > 0;
      const bigRect = bigBox.getBoundingClientRect();
      const lastBefore = strip.lastElementChild as HTMLElement;
      const thumbBefore = lastBefore.getBoundingClientRect();

      // Cập nhật DOM ngay để đo vị trí mới của dải ảnh
      flushSync(() => {
        setActive(to);
        setBigAnim(false);
        if (!forward) setBig(to); // cuộn lên: ô lớn hiện ngay danh mục trước, ảnh cũ bay về dải
      });

      const slots = strip.children;
      const slotStep =
        slots.length > 1
          ? (slots[1] as HTMLElement).getBoundingClientRect().left - (slots[0] as HTMLElement).getBoundingClientRect().left
          : thumbBefore.width + 12;
      const lastAfter = strip.lastElementChild as HTMLElement;
      const thumbAfter = lastAfter.getBoundingClientRect();

      // Ảnh bay: hiện đúng ảnh của danh mục cần bay
      const flyIndex = forward ? to : from;
      Array.from(flyer.children).forEach((c, i) => ((c as HTMLElement).style.display = i === flyIndex ? "block" : "none"));
      const start = forward ? thumbBefore : bigRect;
      const end = forward ? bigRect : thumbAfter;
      const box = (r: DOMRect) => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      Object.assign(flyer.style, box(start), { display: "block" });
      if (!forward) lastAfter.style.visibility = "hidden";

      const fly = flyer.animate([box(start), box(end)], { duration: FLY_MS, easing: EASE, fill: "forwards" });
      const slide = strip.animate(
        [{ transform: `translateX(${forward ? -slotStep : slotStep}px)` }, { transform: "translateX(0)" }],
        { duration: STRIP_MS, easing: EASE },
      );

      const done = () => {
        cleanupRef.current = null;
        flyer.style.display = "none";
        lastAfter.style.visibility = "";
        fly.cancel();
        slide.cancel();
        setBig(activeRef.current);
      };
      cleanupRef.current = done;
      fly.onfinish = () => {
        if (cleanupRef.current === done) done();
      };
    },
    [],
  );

  useEffect(() => {
    let frame = 0;
    let synced = false;
    const update = () => {
      frame = 0;
      const m = metrics();
      if (!m) return;
      const progress = (m.stickyTop - m.rect.top) / m.distance;
      const idx = Math.min(n - 1, Math.max(0, Math.floor(progress * n)));
      // Lần đầu (tải trang khi đã cuộn sẵn): nhảy thẳng tới đúng danh mục, không chạy hiệu ứng
      if (!synced) {
        synced = true;
        activeRef.current = idx;
        setActive(idx);
        setBig(idx);
        return;
      }
      if (idx === activeRef.current) return;
      // Cuộn nhanh qua nhiều nấc: đi từng nấc một để dải ảnh luôn liền mạch
      transitionTo(idx > activeRef.current ? activeRef.current + 1 : activeRef.current - 1);
      if (idx !== activeRef.current) frame = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Không gọi đồng bộ trong effect (flushSync trong transitionTo không được chạy lúc React đang render)
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      cleanupRef.current?.();
    };
  }, [metrics, n, transitionTo]);

  /** Nút Trước / Tiếp / danh sách / ảnh nhỏ: cuộn trang tới đúng nấc để trạng thái luôn khớp vị trí cuộn */
  const goTo = (i: number) => {
    const m = metrics();
    if (!m) return;
    const target = window.scrollY + m.rect.top - m.stickyTop + ((i + 0.5) / n) * m.distance;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  if (n === 0) return null;
  const cur = items[active];
  const queue = queueOf(active, n);

  return (
    <section
      ref={outerRef}
      aria-labelledby="danh-muc-title"
      className="relative bg-white"
      style={{ height: `calc(${n * STEP_SVH}svh + 100svh)` }}
    >
      <div
        ref={innerRef}
        className="sticky top-16 h-[calc(100svh-64px-56px)] min-h-[520px] overflow-hidden lg:top-[76px] lg:h-[calc(100svh-76px)] lg:min-h-[600px]"
      >
        <Container className="flex h-full flex-col gap-4 py-6 sm:py-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_minmax(0,0.85fr)] lg:gap-10 lg:py-10 xl:gap-16">
          {/* ===== Cột trái (mobile: các phần tử con xếp theo order) */}
          <div className="contents lg:flex lg:min-h-0 lg:flex-col lg:justify-between lg:gap-6">
            <div className="order-1 flex items-baseline justify-between gap-4 lg:order-none">
              <h2 id="danh-muc-title" className="text-xl font-bold text-wood-900 sm:text-2xl lg:text-[15px] lg:font-semibold">
                {noOrphan("Chọn đồ gỗ theo từng phòng")}
              </h2>
              <p aria-hidden className="shrink-0 text-[15px] font-semibold text-wood-700 lg:hidden">
                {pad(active + 1)} <span className="text-muted">/ {pad(n)}</span>
              </p>
            </div>

            <div className="order-3 shrink-0 lg:order-none lg:-mt-2 lg:flex lg:min-h-0 lg:flex-1 lg:flex-col lg:justify-between lg:gap-6">
              <div key={cur.slug}>
                <h3 className="cat-text-in text-2xl font-bold leading-[1.12] tracking-[-0.02em] text-wood-900 sm:text-3xl lg:text-[clamp(30px,2.7vw,46px)]">
                  {noOrphan(cur.name)}
                </h3>
                <p className="cat-text-in mt-2 text-[15px] font-semibold text-wood-700 lg:mt-4" style={{ animationDelay: "60ms" }}>
                  {cur.count} mẫu
                </p>
                <p
                  className="cat-text-in mt-1.5 line-clamp-2 max-w-md text-base text-muted lg:mt-3 lg:line-clamp-none"
                  style={{ animationDelay: "120ms" }}
                >
                  {noOrphan(cur.description)}
                </p>
              </div>

              {/* Hàng chờ: ảnh ngoài cùng bên phải là danh mục tiếp theo */}
              {queue.length > 0 && (
                <div className="-m-1 hidden overflow-hidden p-1 lg:block">
                  <ul
                    ref={stripRef}
                    className="grid gap-3"
                    style={{ gridTemplateColumns: `repeat(${queue.length}, minmax(0, 1fr))` }}
                  >
                    {queue.map((idx) => (
                      <li key={items[idx].slug}>
                        <button
                          type="button"
                          onClick={() => goTo(idx)}
                          aria-label={`Chuyển tới ${items[idx].name}`}
                          className="press relative block aspect-[4/5] w-full overflow-hidden rounded-[12px] bg-cream-200"
                        >
                          <Image src={items[idx].image.src} alt="" fill sizes="9vw" className="object-cover" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="hidden items-center justify-between lg:flex">
              <p className="text-[15px] font-semibold text-wood-700">
                <span className="text-[28px] font-bold">{pad(active + 1)}</span>{" "}
                <span className="text-muted">/ {pad(n)}</span>
              </p>
              <Link
                href={cur.href}
                aria-label={`Xem ${cur.count} mẫu ${cur.name}`}
                className="press grid size-14 place-items-center rounded-full border border-wood-500 text-wood-900 hover:border-wood-700 hover:bg-cream-100"
              >
                <ArrowRightIcon className="size-5" />
              </Link>
            </div>
          </div>

          {/* ===== Ảnh lớn ở giữa */}
          <div
            ref={bigRef}
            className="relative order-2 min-h-[180px] flex-1 overflow-hidden rounded-[12px] bg-cream-200 lg:order-none lg:h-full"
          >
            {items.map((it, i) => (
              <div
                key={it.slug}
                aria-hidden={i !== big}
                className={`cat-img absolute inset-0 ${i === big ? "is-active" : ""} ${i === big && bigAnim ? "cat-anim" : ""}`}
              >
                <Image src={it.image.src} alt={it.image.alt} fill sizes={BIG_SIZES} className="object-cover" />
              </div>
            ))}
          </div>

          {/* ===== Cột phải: danh sách + điều khiển */}
          <div className="contents lg:flex lg:min-h-0 lg:flex-col lg:justify-between lg:gap-6">
            <div className="hidden lg:block">

              <ol className="mt-6 space-y-2 xl:mt-8">
                {items.map((it, i) => (
                  <li key={it.slug} className={`cat-row ${i === active ? "is-active" : ""}`}>
                    <button
                      type="button"
                      onClick={() => goTo(i)}
                      aria-current={i === active ? "true" : undefined}
                      className="press block w-full rounded-[8px] py-2 text-left"
                    >
                      <span className={`block text-[14px] font-bold ${i === active ? "text-wood-900" : "text-muted"}`}>
                        {pad(i + 1)}
                      </span>
                      <span className="block text-[13px] text-muted">{it.count} mẫu</span>
                      <span
                        className={`cat-row-title block text-base leading-snug ${
                          i === active ? "font-bold text-wood-900" : "text-muted"
                        }`}
                      >
                        {noOrphan(it.name)}
                      </span>
                    </button>
                  </li>
                ))}
              </ol>
            </div>

            <div className="order-4 flex shrink-0 items-center justify-between gap-3 lg:order-none lg:items-end">

              <Link
                href={cur.href}
                className="press inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-wood-500 px-5 text-[15px] font-semibold text-wood-900 lg:hidden"
              >
                Xem {cur.count} mẫu <ArrowRightIcon className="size-4" />
              </Link>

            </div>
          </div>
        </Container>

        {/* Ảnh bay (desktop): đặt fixed theo toạ độ màn hình, chỉ hiện trong lúc chuyển danh mục */}
        <div
          ref={flyerRef}
          aria-hidden
          className="pointer-events-none fixed z-30 hidden overflow-hidden rounded-[12px] bg-cream-200"
        >
          {items.map((it) => (
            <div key={it.slug} className="absolute inset-0 hidden">
              <Image src={it.image.src} alt="" fill sizes={BIG_SIZES} className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
