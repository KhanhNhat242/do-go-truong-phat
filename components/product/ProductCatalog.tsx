"use client";
// Danh sách sản phẩm /san-pham (REQUIREMENTS mục 5, 10).
// Bố cục theo ảnh mẫu: tiêu đề + số kết quả + sắp xếp ở trên; cột bộ lọc bên trái; lưới 3 cột bên phải.
// Chỉ lọc theo dữ liệu thật có trong data/products.ts: danh mục, màu gỗ.
// Mặc định mở nhóm Danh mục, đóng nhóm Màu gỗ (mở sẵn nếu URL đang lọc theo màu).
// Không có lọc giá (giá chưa có — Q5) và không có giỏ hàng / yêu thích (mục 8.3).
// Trạng thái lọc lưu trên URL: ?danh-muc=a,b&mau=..&sap-xep=..&trang=2
// Lưới 4 cột bằng nhau (md+, mobile 2 cột); mỗi trang 12 mẫu = 3 hàng × 4 cột, nhiều hơn thì phân trang.
import Link from "next/link";
import { useRef, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { categories, products } from "@/data/products";
import type { Product } from "@/data/types";
import { CatalogCard } from "./CatalogCard";
import { ChevronLeftIcon, ChevronRightIcon, HammerIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

type Filters = { cats: string[]; colors: string[]; sort: SortKey; page: number };
type SortKey = "mac-dinh" | "noi-bat" | "ten";

const SORTS: { key: SortKey; label: string }[] = [
  { key: "mac-dinh", label: "Theo danh mục" },
  { key: "noi-bat", label: "Nổi bật trước" },
  { key: "ten", label: "Tên A → Z" },
];

const EMPTY: Filters = { cats: [], colors: [], sort: "mac-dinh", page: 1 };
/** 3 hàng × 4 cột */
const PAGE_SIZE = 12;

const uniq = (xs: (string | null | undefined)[]) => [...new Set(xs.filter((x): x is string => !!x))];
const COLORS = uniq(products.flatMap((p) => p.colors ?? []));
/** Ô màu minh hoạ cho chip màu gỗ (token gỗ gần nhất) */
const SWATCH: Record<string, string> = { "Màu gỗ sáng": "bg-wood-300", "Màu nâu đỏ": "bg-wood-700" };

const list = (v: string | null) => (v ? v.split(",").filter(Boolean) : []);

function apply(f: Filters): Product[] {
  const out = products.filter(
    (p) =>
      (!f.cats.length || f.cats.includes(p.category)) &&
      (!f.colors.length || (p.colors ?? []).some((c) => f.colors.includes(c))),
  );
  if (f.sort === "noi-bat") return [...out].sort((a, b) => Number(!!b.featured) - Number(!!a.featured));
  if (f.sort === "ten") return [...out].sort((a, b) => a.name.localeCompare(b.name, "vi"));
  return out;
}

/** Đọc bộ lọc từ URL (cần bọc Suspense — xem docs useSearchParams) */
export function ProductCatalog() {
  const params = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const sort = params.get("sap-xep");
  const filters: Filters = {
    cats: list(params.get("danh-muc")).filter((s) => categories.some((c) => c.slug === s)),
    colors: list(params.get("mau")).filter((c) => COLORS.includes(c)),
    sort: SORTS.some((s) => s.key === sort) ? (sort as SortKey) : "mac-dinh",
    page: Math.max(1, Number.parseInt(params.get("trang") ?? "1", 10) || 1),
  };

  const update = (next: Filters) => {
    const q = new URLSearchParams();
    if (next.cats.length) q.set("danh-muc", next.cats.join(","));
    if (next.colors.length) q.set("mau", next.colors.join(","));
    if (next.sort !== "mac-dinh") q.set("sap-xep", next.sort);
    if (next.page > 1) q.set("trang", String(next.page));
    const qs = q.toString();
    router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  };

  return <CatalogView filters={filters} onChange={update} />;
}

/** Lớp Tailwind viết đầy đủ (không ghép chuỗi động): lưới 2 cột (< md), 4 cột (md+) */
const SPAN_MD: Record<number, string> = {
  0: "md:hidden",
  1: "md:flex md:col-span-1",
  2: "md:flex md:col-span-2",
  3: "md:flex md:col-span-3",
};

/** Thẻ "Đặt đóng" lấp kín các ô trống ở hàng cuối (RULES R5.9) */
function FillerCard({ count }: { count: number }) {
  const r2 = (2 - (count % 2)) % 2;
  const r4 = (4 - (count % 4)) % 4;
  return (
    <Link
      href="/dong-do-theo-yeu-cau#dat-dong"
      data-reveal="up"
      className={`press group min-h-64 flex-col justify-between rounded-[12px] bg-wood-900 p-5 text-white hover:bg-wood-800 sm:p-6 ${r2 ? "flex col-span-1" : "hidden"} ${SPAN_MD[r4]}`}
    >
      <HammerIcon className="size-7 text-wood-300" />
      <span>
        <span className="block text-lg font-bold leading-snug sm:text-[22px]">{noOrphan("Chưa thấy mẫu ưng ý?")}</span>
        <span className="mt-2 block text-[14px] text-white/80 sm:text-[15px]">
          {noOrphan("Gửi ảnh mẫu và kích thước, Trường Phát nhận đóng theo yêu cầu.")}
        </span>
        <span className="mt-4 inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-full bg-white px-5 text-[15px] font-semibold text-wood-900">
          Đặt đóng ngay <span aria-hidden className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </span>
      </span>
    </Link>
  );
}

function Chip({ on, n, onClick, children }: { on: boolean; n: number; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={on}
      disabled={!on && n === 0}
      onClick={onClick}
      className={`press inline-flex disabled:cursor-not-allowed disabled:opacity-45 min-h-11 items-center gap-2 whitespace-nowrap rounded-full border px-3.5 text-[14px] font-semibold transition-colors ${
        on ? "border-wood-900 bg-wood-900 text-white" : "border-wood-500 bg-white text-wood-900 hover:border-wood-900 hover:bg-cream-100"
      }`}
    >
      {children}
      <span className={`rounded-full px-1.5 text-[13px] ${on ? "bg-white/20" : "bg-cream-200"}`}>{n}</span>
    </button>
  );
}

function Group({ title, defaultOpen = true, children }: { title: string; defaultOpen?: boolean; children: React.ReactNode }) {
  // Chỉ lấy trạng thái lúc tải trang; sau đó để người dùng tự mở/đóng (không tự đóng khi bỏ chọn)
  const [initialOpen] = useState(defaultOpen);
  return (
    <details open={initialOpen} className="group/acc border-b border-line py-2 last:border-b-0">
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between text-[15px] font-bold text-wood-900 [&::-webkit-details-marker]:hidden">
        {title}
        <svg aria-hidden viewBox="0 0 20 20" className="size-4 text-wood-700 transition-transform group-open/acc:rotate-180">
          <path d="M5 8l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </summary>
      <div className="flex flex-wrap gap-2 pt-1 pb-3">{children}</div>
    </details>
  );
}

function Pagination({ page, pages, onGo }: { page: number; pages: number; onGo: (n: number) => void }) {
  const btn =
    "press grid min-h-11 min-w-11 place-items-center rounded-full border px-3 text-[15px] font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-40";
  const idle = "border-wood-500 bg-white text-wood-900 hover:border-wood-900 hover:bg-cream-100";
  return (
    <nav aria-label="Phân trang sản phẩm" className="mt-10 flex flex-wrap items-center justify-center gap-2 border-t border-line pt-8 lg:mt-12">
      <button type="button" onClick={() => onGo(page - 1)} disabled={page === 1} aria-label="Trang trước" className={`${btn} ${idle}`}>
        <ChevronLeftIcon className="size-5" />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => {
        const on = n === page;
        return (
          <button
            key={n}
            type="button"
            onClick={() => onGo(n)}
            aria-label={`Trang ${n}`}
            aria-current={on ? "page" : undefined}
            className={`${btn} ${on ? "border-wood-900 bg-wood-900 text-white" : idle}`}
          >
            {n}
          </button>
        );
      })}
      <button type="button" onClick={() => onGo(page + 1)} disabled={page === pages} aria-label="Trang sau" className={`${btn} ${idle}`}>
        <ChevronRightIcon className="size-5" />
      </button>
    </nav>
  );
}

const toggle = (xs: string[], x: string) => (xs.includes(x) ? xs.filter((y) => y !== x) : [...xs, x]);

export function CatalogView({ filters = EMPTY, onChange }: { filters?: Filters; onChange?: (f: Filters) => void }) {
  const [open, setOpen] = useState(false);
  // Đổi bộ lọc / sắp xếp → về trang 1
  const set = (patch: Partial<Filters>) => onChange?.({ ...filters, page: 1, ...patch });
  const all = apply(filters);
  const pages = Math.max(1, Math.ceil(all.length / PAGE_SIZE));
  const page = Math.min(filters.page, pages);
  const from = (page - 1) * PAGE_SIZE;
  const items = all.slice(from, from + PAGE_SIZE);
  const listTop = useRef<HTMLDivElement>(null);
  const goPage = (n: number) => {
    set({ page: n });
    const el = listTop.current;
    if (el && el.getBoundingClientRect().top < 0) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 96, behavior: reduce ? "auto" : "smooth" });
    }
  };
  const activeCount = filters.cats.length + filters.colors.length;
  // Số mẫu cho từng chip tính trên các bộ lọc còn lại
  const countWith = (patch: Partial<Filters>) => apply({ ...filters, ...patch, sort: "mac-dinh", page: 1 }).length;

  return (
    <>
      {/* Hàng trên: tiêu đề + số kết quả + sắp xếp */}
      <div className="flex flex-col gap-4 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between lg:pb-6">
        {/* H1 nằm ở banner CatalogHero (R9.3: mỗi trang một h1) */}
        <h2 className="text-[26px] font-bold leading-[1.15] tracking-[-0.015em] text-wood-900 sm:text-[30px] lg:text-[34px]">
          {noOrphan("Tất cả mẫu đồ gỗ")}
        </h2>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <p aria-live="polite" className="text-[14px] text-muted sm:text-[15px]">
            {all.length > 0 ? (
              <>
                Hiển thị{" "}
                <strong className="font-semibold text-wood-900">
                  {from + 1}–{from + items.length}
                </strong>{" "}
                / {all.length} mẫu
              </>
            ) : (
              "Không có mẫu phù hợp"
            )}
          </p>
          <label className="flex items-center gap-2 text-[14px] text-muted sm:text-[15px]">
            Sắp xếp
            <select
              value={filters.sort}
              onChange={(e) => set({ sort: e.target.value as SortKey })}
              className="min-h-11 cursor-pointer rounded-full border border-wood-500 bg-white px-4 text-[14px] font-semibold text-wood-900 hover:border-wood-900"
            >
              {SORTS.map((s) => (
                <option key={s.key} value={s.key}>{s.label}</option>
              ))}
            </select>
          </label>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="bo-loc"
            onClick={() => setOpen((v) => !v)}
            className="press inline-flex min-h-11 items-center gap-2 rounded-full bg-wood-900 px-4 text-[14px] font-semibold whitespace-nowrap text-white lg:hidden"
          >
            Bộ lọc
            {activeCount > 0 && <span className="rounded-full bg-white/20 px-1.5 text-[13px]">{activeCount}</span>}
          </button>
        </div>
      </div>

      <div className="mt-6 lg:mt-8 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-10 xl:grid-cols-[280px_minmax(0,1fr)] xl:gap-12">
        {/* Cột bộ lọc */}
        <aside
          id="bo-loc"
          aria-label="Bộ lọc sản phẩm"
          className={`${open ? "block" : "hidden"} mb-6 rounded-[12px] border border-line px-4 lg:sticky lg:top-24 lg:mb-0 lg:block lg:self-start lg:rounded-none lg:border-0 lg:px-0`}
        >
          <div className="flex min-h-11 items-center justify-between border-b border-line">
            <p className="text-[15px] font-semibold text-muted">Bộ lọc</p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={() => set({ cats: [], colors: [] })}
                className="inline-flex min-h-11 items-center text-[14px] font-semibold text-wood-700 underline underline-offset-4 hover:text-wood-900"
              >
                Xoá bộ lọc
              </button>
            )}
          </div>

          <Group title="Danh mục">
            {categories.map((c) => {
              const on = filters.cats.includes(c.slug);
              return (
                <Chip key={c.slug} on={on} n={countWith({ cats: [c.slug] })} onClick={() => set({ cats: toggle(filters.cats, c.slug) })}>
                  {c.shortName}
                </Chip>
              );
            })}
          </Group>


          {COLORS.length > 0 && (
            <Group title="Màu gỗ" defaultOpen={filters.colors.length > 0}>
              {COLORS.map((c) => {
                const on = filters.colors.includes(c);
                return (
                  <Chip key={c} on={on} n={countWith({ colors: [c] })} onClick={() => set({ colors: toggle(filters.colors, c) })}>
                    <span aria-hidden className={`size-4 rounded-full border border-white/60 ${SWATCH[c] ?? "bg-wood-500"}`} />
                    {c}
                  </Chip>
                );
              })}
            </Group>
          )}
        </aside>

        {/* Lưới sản phẩm */}
        {items.length > 0 ? (
          <div ref={listTop} className="scroll-mt-24">
            <div className="grid grid-cols-2 gap-x-3.5 gap-y-6 sm:gap-x-4 md:grid-cols-4 lg:gap-x-5 lg:gap-y-8 xl:gap-x-6">
              {items.map((p, i) => (
                <CatalogCard key={p.slug} product={p} index={i} />
              ))}
              {/* Chỉ trang cuối mới thiếu ô → lấp bằng thẻ Đặt đóng */}
              {page === pages && <FillerCard count={items.length} />}
            </div>
            {pages > 1 && <Pagination page={page} pages={pages} onGo={goPage} />}
          </div>
        ) : (
          <div className="flex flex-col items-start gap-4 rounded-[12px] border border-line bg-cream-100 p-6 sm:p-8">
            <p className="text-lg font-bold text-wood-900">{noOrphan("Chưa có mẫu khớp bộ lọc")}</p>
            <p className="text-base text-muted">{noOrphan("Thử bỏ bớt bộ lọc, hoặc gửi ảnh mẫu để Trường Phát đóng theo yêu cầu.")}</p>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => set({ cats: [], colors: [] })}
                className="press inline-flex min-h-11 items-center rounded-full bg-wood-900 px-5 text-[15px] font-semibold text-white hover:bg-wood-700"
              >
                Xoá bộ lọc
              </button>
              <Link
                href="/dong-do-theo-yeu-cau#dat-dong"
                className="press inline-flex min-h-11 items-center rounded-full border border-wood-500 bg-white px-5 text-[15px] font-semibold text-wood-900 hover:border-wood-900"
              >
                Đặt đóng theo yêu cầu
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
