// /san-pham/[slug] — Chi tiết sản phẩm (FR-05): ảnh, kích thước, chất liệu, bảo hành + CTA
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCategory, getProduct, products } from "@/data/products";
import { PENDING, site, stats, tetPromo } from "@/data/site";
import type { Availability } from "@/data/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { OptionPicker } from "@/components/product/OptionPicker";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  BoxIcon,
  HammerIcon,
  LeafIcon,
  PaletteIcon,
  PhoneIcon,
  RulerIcon,
  ShieldIcon,
  TruckIcon,
  ZaloIcon,
} from "@/components/ui/Icons";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ProductCard } from "@/components/product/ProductCard";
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
  // Luôn đủ 4 mẫu (không để ô trống): ưu tiên cùng danh mục, sau đó mẫu khác
  const related = [
    ...products.filter((p) => p.category === product.category && p.slug !== product.slug),
    ...products.filter((p) => p.category !== product.category),
  ].slice(0, 4);

  // FR-05: 4 thông số bắt buộc. Thiếu dữ liệu → hiển thị trung tính (RULES R2.3). TODO(sale): Q5
  const specs = [
    { icon: RulerIcon, label: "Kích thước", value: product.dimensions?.join(" · ") ?? PENDING.spec },
    { icon: LeafIcon, label: "Chất liệu", value: product.material ?? PENDING.spec },
    { icon: ShieldIcon, label: "Bảo hành", value: product.warranty ?? "Đến 5 năm (tuỳ sản phẩm)" },
    { icon: PaletteIcon, label: "Màu gỗ", value: product.colors?.join(", ") ?? "Nhiều màu gỗ, liên hệ để chọn" },
    { icon: BoxIcon, label: "Tình trạng", value: availabilityLabel[product.availability] },
  ];

  return (
    <>
      <div className="border-b border-line bg-cream-100">
        <Container>
          <nav aria-label="Đường dẫn" className="py-3.5">
            <ol className="no-scrollbar flex items-center gap-1.5 overflow-x-auto whitespace-nowrap text-[14px] text-muted">
              <li><Link href="/" className="hover:text-wood-900">Trang chủ</Link></li>
              <li aria-hidden>/</li>
              <li><Link href="/san-pham" className="hover:text-wood-900">Sản phẩm</Link></li>
              <li aria-hidden>/</li>
              <li className="shrink-0"><Link href={`/san-pham?danh-muc=${category.slug}`} className="hover:text-wood-900">{noOrphan(category.shortName)}</Link></li>
              <li aria-hidden>/</li>
              <li aria-current="page" className="shrink-0 font-semibold text-wood-900">{noOrphan(product.name)}</li>
            </ol>
          </nav>
        </Container>
      </div>

      <section className="bg-white py-8 lg:py-16">
        <Container className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14 xl:gap-20">
          <ProductGallery images={product.images} name={product.name} />

          <div>
            <h1 className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.02em] text-wood-900 sm:text-[38px] lg:text-[44px]">
              {noOrphan(product.name)}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="text-2xl font-extrabold text-wood-700 sm:text-[28px]">
                {product.price ? formatVND(product.price) : PENDING.price}
              </span>
              {product.installment && (
                <span className="rounded-full bg-promo-yellow px-3 py-1 text-[14px] font-bold text-wood-900">{tetPromo.installment}</span>
              )}
            </div>

            <p className="mt-4 text-base text-muted sm:text-[17px]">{noOrphan(product.description)}</p>

            {/* Micro-interaction: chọn kích thước / màu gỗ — chỉ từ dữ liệu thật */}
            <OptionPicker
              groups={[
                { label: "Chọn kích thước", options: product.dimensions ?? [] },
                { label: "Chọn màu gỗ", options: product.colors ?? [] },
              ]}
            />

            <dl className="mt-6 overflow-hidden rounded-[12px] border border-line">
              {specs.map(({ icon: Icon, label, value }, i) => (
                <div key={label} className={`grid grid-cols-[auto_1fr] items-start gap-3 px-4 py-3.5 sm:grid-cols-[170px_1fr] sm:px-5 ${i % 2 ? "bg-white" : "bg-cream-100"}`}>
                  <dt className="flex items-center gap-2.5 text-[15px] font-semibold text-wood-900">
                    <Icon className="size-[18px] text-wood-700" /> {label}
                  </dt>
                  <dd className="text-right text-[15px] sm:text-left">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <ButtonLink href={site.phone.tel} size="lg">
                <PhoneIcon className="size-5" /> Gọi {site.phone.display}
              </ButtonLink>
              <ButtonLink href={site.zalo} variant="outline" size="lg">
                <ZaloIcon className="size-6" /> Nhắn Zalo hỏi giá
              </ButtonLink>
              <ButtonLink href="/dong-do-theo-yeu-cau#dat-dong" variant="outline" size="lg" className="sm:col-span-2">
                <HammerIcon className="size-5" /> Đặt đóng theo yêu cầu
              </ButtonLink>
            </div>

            <p className="mt-4 flex items-center gap-2 text-[15px] text-muted">
              <TruckIcon className="size-5 shrink-0 text-wood-700" /> {tetPromo.freeShipping}
            </p>
          </div>
        </Container>
      </section>

      {related.length === 4 && (
        <section className="bg-cream-100 py-14 lg:py-22">
          <Container>
            <SectionHeading title="Xem thêm mẫu khác" />
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 lg:gap-6">
              {related.map((p, i) => (
                <ProductCard key={p.slug} product={p} index={i} />
              ))}
            </div>
          </Container>
        </section>
      )}
    </>
  );
}
