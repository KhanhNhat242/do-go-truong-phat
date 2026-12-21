"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categories, products } from "@/data/products";
import type { CategorySlug } from "@/data/types";
import { ProductCard } from "./ProductCard";
import { HammerIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

// Lớp Tailwind phải viết đầy đủ (không ghép chuỗi động)
const SPAN_LG: Record<number, string> = { 0: "lg:hidden", 1: "lg:flex lg:col-span-1", 2: "lg:flex lg:col-span-2" };
const SPAN_XL: Record<number, string> = { 0: "xl:hidden", 1: "xl:flex xl:col-span-1", 2: "xl:flex xl:col-span-2", 3: "xl:flex xl:col-span-3" };

/** Thẻ "Đặt đóng" lấp kín các ô trống ở hàng cuối (không để khoảng trống thừa) */
function FillerCard({ count }: { count: number }) {
  const r2 = (2 - (count % 2)) % 2;
  const r3 = (3 - (count % 3)) % 3;
  const r4 = (4 - (count % 4)) % 4;
  const cls = `${r2 ? "flex col-span-1" : "hidden"} ${SPAN_LG[r3]} ${SPAN_XL[r4]}`;
  return (
    <Link
      href="/dong-do-theo-yeu-cau#dat-dong"
      data-reveal="up"
      className={`press group min-h-64 flex-col justify-between rounded-[12px] bg-wood-900 p-5 text-white hover:bg-wood-800 sm:p-7 ${cls}`}
    >
      <HammerIcon className="size-7 text-wood-300" />
      <span>
        <span className="block text-lg font-bold leading-snug sm:text-[22px]">{noOrphan("Chưa thấy mẫu ưng ý?")}</span>
        <span className="mt-2 block text-[14px] text-white/80 sm:text-[15px]">{noOrphan("Gửi ảnh mẫu và kích thước, Trường Phát nhận đóng theo yêu cầu.")}</span>
        <span className="mt-4 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[15px] font-semibold text-wood-900">
          Đặt đóng ngay <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}

const isCategory = (s: string | null): s is CategorySlug => categories.some((c) => c.slug === s);

/** Lọc theo 5 danh mục qua ?danh-muc= (cần bọc Suspense — xem docs useSearchParams) */
export function ProductCatalog() {
  const params = useSearchParams();
  const raw = params.get("danh-muc");
  const active = isCategory(raw) ? raw : null;
  return <CatalogView active={active} />;
}

export function CatalogView({ active }: { active: CategorySlug | null }) {
  const list = active ? products.filter((p) => p.category === active) : products;
  const tabs = [{ slug: null, name: "Tất cả", count: products.length }, ...categories.map((c) => ({ slug: c.slug, name: c.shortName, count: products.filter((p) => p.category === c.slug).length }))];

  return (
    <>
      <div className="sticky top-16 z-30 -mx-4 mb-7 border-b border-line bg-white/95 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:static lg:mx-0 lg:mb-10 lg:border-0 lg:bg-transparent lg:p-0 lg:backdrop-blur-none">
        <nav aria-label="Lọc theo danh mục" className="no-scrollbar flex gap-2 overflow-x-auto lg:flex-wrap">
          {tabs.map((t) => {
            const on = t.slug === active;
            return (
              <Link
                key={t.name}
                href={t.slug ? `/san-pham?danh-muc=${t.slug}` : "/san-pham"}
                scroll={false}
                aria-current={on ? "page" : undefined}
                className={`press inline-flex min-h-11 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold ${
                  on ? "border-wood-900 bg-wood-900 text-white" : "border-wood-500 bg-white text-wood-900 hover:border-wood-900 hover:bg-cream-100"
                }`}
              >
                {t.name}
                <span className={`rounded-full px-2 text-[13px] ${on ? "bg-white/20" : "bg-cream-200"}`}>{t.count}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-3 lg:gap-6 xl:grid-cols-4">
        {list.map((p, i) => (
          <ProductCard key={p.slug} product={p} index={i} />
        ))}
        <FillerCard count={list.length} />
      </div>
    </>
  );
}
