// /san-pham/[slug] — Chi tiết sản phẩm (FR-05): ảnh, kích thước, chất liệu, bảo hành + CTA
// Bố cục theo ảnh mẫu: gallery trái (ảnh lớn + 4 ảnh nhỏ), thông tin phải (breadcrumb, tên, giá, lựa chọn,
// nút Gọi / Zalo thay cho giỏ hàng, bảng thông số); dưới là tab dọc + dải mẫu liên quan có nút trước/sau.
// Không có đánh giá sao, số người đang xem, giỏ hàng (không có dữ liệu thật / ngoài phạm vi 8.3).
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getProduct, products } from "@/data/products";
import { PENDING, site, stats, tetPromo } from "@/data/site";
import type { Availability } from "@/data/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { OptionPicker } from "@/components/product/OptionPicker";
import { BoxIcon, HammerIcon, MapPinIcon, PhoneIcon, TruckIcon, ZaloIcon } from "@/components/ui/Icons";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductTabs } from "@/components/product/ProductTabs";
import { RelatedCarousel } from "@/components/product/RelatedCarousel";
import { formatVND } from "@/lib/format";
import { noOrphan } from "@/lib/text";

const availabilityLabel: Record<Availability, string> = {
  "co-san": "Hàng có sẵn",
  "dat-theo-yeu-cau": "Đặt theo yêu cầu",
  "ca-hai": "Có sẵn · Nhận đặt theo yêu cầu",
};

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/san-pham/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "Không tìm thấy sản phẩm" };
  return {
    title: p.name,
    description: `${p.description} ${stats.warranty}, miễn phí vận chuyển và lắp đặt, trả góp 0%.`,
    openGraph: { images: [{ url: p.images[0].src, alt: p.images[0].alt }] },
  };
}

export default async function ProductPage({ params }: PageProps<"/san-pham/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = getCategory(product.category);
  // Ưu tiên cùng danh mục, sau đó mẫu khác (đủ để cuộn ngang)
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 8);

  // FR-05: thông số bắt buộc. Thiếu dữ liệu → hiển thị trung tính (RULES R2.3). TODO(sale): Q5
  const specs = [
    { label: "Danh mục", value: category.shortName, href: `/san-pham?danh-muc=${category.slug}` },
    { label: "Kích thước", value: product.dimensions?.join(" · ") ?? PENDING.spec },
    { label: "Chất liệu", value: product.material ?? PENDING.spec },
    { label: "Bảo hành", value: product.warranty ?? "Đến 5 năm (tuỳ sản phẩm)" },
  ];
  const info = [
    { label: "Chất liệu", value: product.material ?? PENDING.spec },
    { label: "Kích thước", value: product.dimensions?.join(", ") ?? PENDING.spec },
    { label: "Màu gỗ", value: product.colors?.join(", ") ?? "Nhiều màu gỗ, liên hệ để chọn" },
    { label: "Tình trạng", value: availabilityLabel[product.availability] },
  ];

  const crumb = "inline-flex min-h-11 items-center underline-offset-4 hover:text-wood-900 hover:underline";

  return (
    <>
      <section className="bg-white pt-2 pb-14 sm:pt-4 lg:pt-10 lg:pb-22">
        <Container className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)] lg:grid-rows-[auto_1fr] lg:gap-x-14 lg:gap-y-1 xl:gap-x-20">
          {/* Breadcrumb: mobile nằm trên ảnh, desktop nằm trong cột phải (như mẫu) */}
          <nav aria-label="Đường dẫn" className="lg:col-start-2 lg:row-start-1">
            <ol className="no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-[14px] text-muted">
              <li><Link href="/" className={crumb}>Trang chủ</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/san-pham" className={crumb}>Sản phẩm</Link></li>
              <li aria-hidden>/</li>
              <li><Link href={`/san-pham?danh-muc=${category.slug}`} className={crumb}>{category.shortName}</Link></li>
            </ol>
          </nav>

          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <ProductGallery images={product.images} name={product.name} badge={product.featured ? "Nổi bật" : undefined} />
          </div>

          <div className="lg:col-start-2 lg:row-start-2">
            <h1 className="text-[28px] font-bold leading-[1.15] tracking-[-0.02em] text-wood-900 sm:text-[34px] lg:text-[40px]">
              {noOrphan(product.name)}
            </h1>
            <p className="mt-3 text-base text-muted">{noOrphan(product.description)}</p>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <span className="text-2xl font-bold text-wood-900 sm:text-[28px]">
                {product.price ? formatVND(product.price) : PENDING.price}
              </span>
              {product.installment && (
                <span className="rounded-full bg-promo-yellow px-3 py-1 text-[14px] font-bold text-wood-900">{tetPromo.installment}</span>
              )}
            </div>

            <div className="mt-5 border-t border-line">
              {/* Chọn kích thước / màu gỗ — chỉ từ dữ liệu thật */}
              <OptionPicker
                groups={[
                  { label: "Màu gỗ", options: product.colors ?? [] },
                  { label: "Kích thước", options: product.dimensions ?? [] },
                ]}
              />
            </div>

            <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[14px] font-semibold uppercase tracking-[0.04em] text-wood-900">
              <li className="flex items-center gap-2">
                <BoxIcon className="size-[18px] text-wood-700" /> {availabilityLabel[product.availability]}
              </li>
              <li className="flex items-center gap-2">
                <TruckIcon className="size-[18px] text-wood-700" /> {tetPromo.freeShipping}
              </li>
            </ul>

            {/* Thay cho "số lượng + thêm vào giỏ" của mẫu: liên hệ trực tiếp */}
            <div className="mt-6 grid gap-3">
              <ButtonLink href={site.phone.tel} size="lg" className="w-full !rounded-[10px]">
                <PhoneIcon className="size-5" /> Gọi {site.phone.display} để báo giá
              </ButtonLink>
              <ButtonLink href={site.zalo} external variant="outline" size="lg" className="w-full !rounded-[10px]">
                <ZaloIcon className="size-6" /> Nhắn Zalo hỏi giá mẫu này
              </ButtonLink>
            </div>

            <ul className="mt-3 flex flex-wrap gap-x-6 border-b border-line pb-4 text-[15px] font-semibold text-wood-900">
              <li>
                <Link href="/dong-do-theo-yeu-cau#dat-dong" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
                  <HammerIcon className="size-[18px] text-wood-700" /> Đặt đóng theo yêu cầu
                </Link>
              </li>
              <li>
                <Link href="/cua-hang" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">
                  <MapPinIcon className="size-[18px] text-wood-700" /> Xem 2 cửa hàng
                </Link>
              </li>
            </ul>

            <dl className="mt-4 grid grid-cols-[110px_minmax(0,1fr)] gap-x-4 gap-y-2.5 text-[15px]">
              {specs.map(({ label, value, href }) => (
                <div key={label} className="contents">
                  <dt className="text-[13px] font-semibold uppercase tracking-[0.06em] text-muted">{label}</dt>
                  <dd className="text-foreground">
                    {href ? (
                      <Link href={href} className="underline-offset-4 hover:underline">{value}</Link>
                    ) : (
                      noOrphan(value)
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>

        {/* Tab thông tin */}
        <Container className="mt-14 lg:mt-22">
          <ProductTabs
            tabs={[
              {
                label: "Mô tả",
                content: (
                  <div className="max-w-3xl">
                    <p className="text-base text-foreground sm:text-[17px]">{noOrphan(product.description)}</p>
                    <h3 className="mt-6 text-lg font-bold text-wood-900">Thông tin</h3>
                    <ul className="mt-3 space-y-2 text-base">
                      {info.map(({ label, value }) => (
                        <li key={label} className="flex gap-2.5">
                          <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-wood-700" />
                          <span><span className="font-semibold text-wood-900">{label}:</span> {noOrphan(value)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ),
              },
              {
                label: "Giao hàng & lắp đặt",
                content: (
                  <div className="max-w-3xl space-y-3 text-base">
                    <p>{noOrphan(`${tetPromo.freeShipping}.`)}</p>
                    <p className="text-muted">
                      {/* TODO(sale): Q8 — phạm vi miễn phí giao & lắp */}
                      Khu vực áp dụng: {tetPromo.freeShippingArea ?? PENDING.info}.
                    </p>
                  </div>
                ),
              },
              {
                label: "Bảo hành & trả góp",
                content: (
                  <div className="max-w-3xl space-y-3 text-base">
                    <p>{noOrphan(`Bảo hành: ${product.warranty ?? "đến 5 năm (tuỳ sản phẩm)"}.`)}</p>
                    {product.installment && (
                      <p>
                        {/* TODO(sale): Q7 — điều kiện trả góp */}
                        {tetPromo.installment}. {noOrphan(`Điều kiện: ${tetPromo.installmentTerms ?? "gọi hoặc nhắn Zalo để được tư vấn"}.`)}
                      </p>
                    )}
                  </div>
                ),
              },
            ]}
          />
        </Container>
      </section>

      {related.length >= 4 && (
        <section className="bg-cream-100 py-14 lg:py-22">
          <Container>
            <RelatedCarousel title="Có thể anh/chị cũng thích" products={related} />
          </Container>
        </section>
      )}
    </>
  );
}
