// Trang chủ – Section 3: 5 danh mục sản phẩm (REQUIREMENTS 5.1)
// Bento Box Grid: "Combo phòng ngủ" là ô lớn nhất (2×2). Danh mục chưa có sản phẩm tự ẩn
// (vd Phòng khách / Phòng ăn khi sale chưa xác nhận Q3) và lưới tự cân lại, không để ô trống.
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { categories, productsIn } from "@/data/products";
import type { CategorySlug } from "@/data/types";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

const FEATURED: CategorySlug = "combo-phong-ngu";

// Lớp Tailwind viết đầy đủ (không ghép chuỗi động).
// md+: lưới 4 cột × 2 hàng. Ô lớn chiếm 2×2 bên trái, các ô còn lại lấp 2×2 bên phải.
// mobile: 2 cột; ô lớn rộng cả hàng, ô lẻ cuối cùng cũng rộng cả hàng.
const BIG = "col-span-2 aspect-[4/3] sm:aspect-[16/9] md:aspect-auto md:row-span-2";
const SMALL = "aspect-[4/5] sm:aspect-[4/3] md:aspect-auto";
const WIDE_MOBILE = "col-span-2 aspect-[16/9] md:aspect-auto";

/** Kích thước từng ô phụ theo số ô phụ m (m = 1..4) để phần bên phải luôn kín 2×2 */
function restSpan(i: number, m: number) {
  const lastOddOnMobile = m % 2 === 1 && i === m - 1;
  if (m === 1) return `${WIDE_MOBILE} md:col-span-2 md:row-span-2`;
  if (m === 2) return `${SMALL} md:col-span-2`;
  if (m === 3) return i === 0 ? `${SMALL} md:col-span-2` : lastOddOnMobile ? `${WIDE_MOBILE} md:col-span-1` : SMALL;
  return lastOddOnMobile ? WIDE_MOBILE : SMALL;
}

export function CategoryGrid() {
  const visible = categories
    .map((c) => ({ ...c, count: productsIn(c.slug).length }))
    .filter((c) => c.count > 0);
  const big = visible.find((c) => c.slug === FEATURED) ?? visible[0];
  const rest = visible.filter((c) => c !== big).slice(0, 4);
  const tiles = big ? [{ c: big, cls: BIG, isBig: true }, ...rest.map((c, i) => ({ c, cls: restSpan(i, rest.length), isBig: false }))] : [];

  return (
    <section aria-labelledby="danh-muc-title" className="bg-white py-15 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="danh-muc-title"
          title="Chọn đồ gỗ theo từng phòng"
          action={
            <ButtonLink href="/san-pham" variant="outline">
              Tất cả sản phẩm <ArrowRightIcon className="size-4" />
            </ButtonLink>
          }
        />
        <ul className="grid grid-cols-2 gap-3.5 sm:gap-4 md:grid-cols-4 md:auto-rows-[220px] lg:auto-rows-[clamp(240px,21vw,330px)] lg:gap-6">
          {tiles.map(({ c, cls, isBig }, i) => (
            <li
              key={c.slug}
              data-reveal={isBig ? "zoom" : "up"}
              style={{ "--reveal-delay": `${i * 80}ms` } as CSSProperties}
              className={`group relative overflow-hidden rounded-[12px] bg-cream-200 ${cls}`}
            >
              {c.images.length > 1 ? (
                <div className="bento-img absolute inset-0 grid grid-cols-2 gap-0.5">
                  {c.images.map((img) => (
                    <div key={img.src} className="relative overflow-hidden">
                      <Image
                        src={img.src}
                        alt={img.alt}
                        fill
                        sizes={isBig ? "(min-width: 768px) 25vw, 50vw" : "(min-width: 768px) 12vw, 25vw"}
                        className="reveal-zoom object-cover"
                      />
                    </div>
                  ))}
                </div>
              ) : (
                // lớp bọc phóng nhẹ khi hover (bento-img), ảnh bên trong giữ hiệu ứng reveal-zoom
                <div className="bento-img absolute inset-0">
                  <Image
                    src={c.images[0].src}
                    alt={c.images[0].alt}
                    fill
                    sizes={isBig ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
                    className="reveal-zoom object-cover"
                  />
                </div>
              )}
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-wood-900/85 via-wood-900/20 to-transparent" />
              <div className={`absolute inset-x-0 bottom-0 ${isBig ? "p-4 sm:p-6 lg:p-8" : "p-3.5 sm:p-5"}`}>
                <div className="min-w-0">
                  <h3 className={`font-bold leading-tight text-white ${isBig ? "text-xl sm:text-2xl lg:text-[30px]" : "text-base sm:text-xl"}`}>
                    <Link
                      href={`/san-pham?danh-muc=${c.slug}`}
                      className="after:absolute after:inset-0 after:rounded-[12px] focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-3 focus-visible:after:-outline-offset-4 focus-visible:after:outline-white"
                    >
                      {noOrphan(c.name)}
                    </Link>
                  </h3>
                  {isBig && (
                    <p className="mt-2 hidden max-w-md text-base text-white/90 sm:block">{noOrphan(c.description)}</p>
                  )}
                  <p className="mt-1 text-[14px] font-medium text-white/90">
                    {c.count} mẫu <span aria-hidden className="inline-block transition-transform duration-200 group-hover:translate-x-1">→</span>
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
