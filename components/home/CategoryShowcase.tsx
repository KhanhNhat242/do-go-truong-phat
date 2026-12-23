"use client";
// Trang chủ – Section 3: danh mục (REQUIREMENTS 5.1, 9.4). Phần client của CategoryGrid.
// Bố cục carousel theo ảnh mẫu (yêu cầu chủ dự án 23/12/2026):
// - Tiêu đề căn giữa phía trên.
// - Dải thẻ ảnh: thẻ đang chọn ở giữa, cỡ lớn, có khung 4 góc chữ L; thẻ hai bên thu nhỏ, ló ra ở mép.
//   Thẻ bên cạnh: tên ở góc trên trái. Thẻ đang chọn: tên trên dải tối ở đáy.
// - Hàng dưới: bộ đếm 01 / 05 + nút Trước / Tiếp | mô tả danh mục đang chọn | nút "Xem N mẫu".
// Section ghim (sticky) khi cuộn: mỗi nấc cuộn kích hoạt danh mục kế tiếp → dải thẻ trượt từ phải sang trái,
// thẻ kế tiếp phóng lên thành thẻ đang chọn, chữ mô tả đổi theo (hiệu ứng .cat-text-in).
// prefers-reduced-motion: đổi ngay, không chuyển động.
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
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
/** Tỉ lệ thu nhỏ của thẻ không được chọn */
const SIDE_SCALE = 0.8;

/** Một góc chữ L của khung quanh thẻ đang chọn */
const corner = "absolute size-[clamp(28px,3.2vw,52px)] border-wood-900";

export function CategoryShowcase({ items }: { items: ShowcaseItem[] }) {
  const n = items.length;
  const [active, setActive] = useState(0);
  const outerRef = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  const metrics = useCallback(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return null;
    const rect = outer.getBoundingClientRect();
    const stickyTop = parseFloat(getComputedStyle(inner).top) || 0;
    const distance = Math.max(1, rect.height - inner.offsetHeight);
    return { rect, stickyTop, distance };
  }, []);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const m = metrics();
      if (!m) return;
      const progress = (m.stickyTop - m.rect.top) / m.distance;
      setActive(Math.min(n - 1, Math.max(0, Math.floor(progress * n))));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    frame = requestAnimationFrame(update);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [metrics, n]);

  /** Nút Trước / Tiếp / bấm thẻ: cuộn trang tới đúng nấc để trạng thái luôn khớp vị trí cuộn */
  const goTo = (i: number) => {
    const m = metrics();
    if (!m) return;
    const target = window.scrollY + m.rect.top - m.stickyTop + ((i + 0.5) / n) * m.distance;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: target, behavior: reduce ? "auto" : "smooth" });
  };

  if (n === 0) return null;
  const cur = items[active];

  return (
    <section
      ref={outerRef}
      aria-labelledby="danh-muc-title"
      className="relative bg-white"
      style={{ height: `calc(${n * STEP_SVH}svh + 100svh)` }}
    >
      <div
        ref={innerRef}
        className="sticky top-16 flex h-[calc(100svh-64px-56px)] min-h-[560px] flex-col overflow-hidden py-6 sm:py-8 lg:top-[76px] lg:h-[calc(100svh-76px)] lg:min-h-[640px] lg:py-[clamp(28px,5svh,56px)]"
        style={
          {
            // Bề ngang thẻ đang chọn (tỉ lệ 4:5): mobile theo bề ngang màn hình, desktop theo chiều cao màn hình
            "--card-w": "min(72vw, 46svh * 0.8, 340px)",
            "--card-gap": "clamp(16px, 3vw, 48px)",
          } as CSSProperties
        }
      >
        <Container className="shrink-0 text-center">
          <h2
            id="danh-muc-title"
            className="text-[26px] font-bold leading-[1.18] tracking-[-0.015em] text-wood-900 sm:text-[32px] lg:text-[clamp(30px,2.6vw,40px)]"
          >
            {noOrphan("Chọn đồ gỗ theo từng phòng")}
          </h2>
        </Container>

        {/* ===== Carousel */}
        <div className="relative my-auto py-5 lg:py-6 lg:[--card-w:min(30vw,54svh*0.8,460px)]">
          {/* Khung 4 góc chữ L quanh thẻ đang chọn (đứng yên, thẻ trượt vào trong khung) */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ width: "calc(var(--card-w) + 28px)", height: "calc(var(--card-w) * 1.25 + 28px)" }}
          >
            <span className={`${corner} left-0 top-0 border-l-[3px] border-t-[3px]`} />
            <span className={`${corner} right-0 top-0 border-r-[3px] border-t-[3px]`} />
            <span className={`${corner} bottom-0 left-0 border-b-[3px] border-l-[3px]`} />
            <span className={`${corner} bottom-0 right-0 border-b-[3px] border-r-[3px]`} />
          </div>

          <ul
            className="flex items-center transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            style={{
              gap: "var(--card-gap)",
              paddingLeft: "calc(50% - var(--card-w) / 2)",
              transform: `translateX(calc(${-active} * (var(--card-w) + var(--card-gap))))`,
            }}
          >
            {items.map((it, i) => {
              const isActive = i === active;
              const card = (
                <>
                  <Image
                    src={it.image.src}
                    alt={it.image.alt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 72vw"
                    className="object-cover"
                  />
                  {/* Tên ở góc trên trái (thẻ bên cạnh) */}
                  <span
                    className={`absolute inset-x-0 top-0 bg-linear-to-b from-wood-900/70 to-transparent px-4 pb-8 pt-3 text-left text-[15px] font-semibold text-white transition-opacity duration-500 sm:text-base ${
                      isActive ? "opacity-0" : "opacity-100"
                    }`}
                  >
                    {noOrphan(it.name)}
                  </span>
                  {/* Tên trên dải tối ở đáy (thẻ đang chọn) */}
                  <span
                    className={`absolute bottom-0 left-0 max-w-[85%] bg-wood-900/80 px-4 py-3 text-left text-base font-semibold text-white transition-all duration-500 sm:px-5 sm:py-4 sm:text-lg lg:text-xl ${
                      isActive ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
                    }`}
                  >
                    {noOrphan(it.name)}
                  </span>
                </>
              );
              const cls = "relative block aspect-[4/5] w-full overflow-hidden bg-cream-200";
              return (
                <li
                  key={it.slug}
                  className="shrink-0 transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    width: "var(--card-w)",
                    // Thẻ hai bên thu nhỏ về phía thẻ đang chọn để khoảng cách giữa các thẻ giữ nguyên
                    transform: isActive ? "none" : `scale(${SIDE_SCALE})`,
                    transformOrigin: i < active ? "right center" : "left center",
                    opacity: Math.abs(i - active) > 2 ? 0 : 1,
                  }}
                >
                  {isActive ? (
                    <Link href={it.href} aria-label={`Xem ${it.count} mẫu ${it.name}`} className={cls}>
                      {card}
                    </Link>
                  ) : (
                    <button type="button" onClick={() => goTo(i)} aria-label={`Chuyển tới ${it.name}`} className={`press ${cls}`}>
                      {card}
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        {/* ===== Hàng dưới: bộ đếm + Trước/Tiếp | mô tả danh mục đang chọn | Xem N mẫu */}
        <Container className="shrink-0">
          <div className="flex flex-col items-center gap-4 lg:grid lg:grid-cols-[1fr_minmax(0,560px)_1fr] lg:items-center lg:gap-8">
            <div className="order-2 flex items-center gap-3 lg:order-none lg:justify-self-start">
              <button
                type="button"
                onClick={() => goTo(Math.max(0, active - 1))}
                disabled={active === 0}
                aria-label="Danh mục trước"
                className="press grid size-11 place-items-center rounded-full border border-wood-500 text-wood-900 hover:border-wood-700 hover:bg-cream-100 disabled:opacity-40"
              >
                <ChevronLeftIcon className="size-5" />
              </button>
              <p className="min-w-[72px] text-center text-[15px] font-semibold text-wood-700" aria-live="polite">
                <span className="text-[22px] font-bold">{pad(active + 1)}</span> <span className="text-muted">/ {pad(n)}</span>
              </p>
              <button
                type="button"
                onClick={() => goTo(Math.min(n - 1, active + 1))}
                disabled={active === n - 1}
                aria-label="Danh mục tiếp theo"
                className="press grid size-11 place-items-center rounded-full border border-wood-500 text-wood-900 hover:border-wood-700 hover:bg-cream-100 disabled:opacity-40"
              >
                <ChevronRightIcon className="size-5" />
              </button>
            </div>

            <div key={cur.slug} className="order-1 text-center lg:order-none">
              <p className="cat-text-in text-[15px] font-semibold text-wood-700">
                {cur.name} · {cur.count} mẫu
              </p>
              <p className="cat-text-in mt-1 line-clamp-2 text-base text-muted" style={{ animationDelay: "80ms" }}>
                {noOrphan(cur.description)}
              </p>
            </div>

            <Link
              href={cur.href}
              className="press order-3 hidden min-h-11 items-center gap-2 whitespace-nowrap rounded-full border border-wood-500 px-5 text-[15px] font-semibold text-wood-900 hover:border-wood-700 hover:bg-cream-100 sm:inline-flex lg:order-none lg:justify-self-end"
            >
              Xem {cur.count} mẫu <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
