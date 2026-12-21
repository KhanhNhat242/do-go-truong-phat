// /cua-hang — Hệ thống 2 cửa hàng (FR-04)
import type { Metadata } from "next";
import Image from "next/image";
import { banners, deliveryGallery, site, stores } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/layout/PageHero";
import { StoreCard } from "@/components/stores/StoreCard";
import { FacebookIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

export const metadata: Metadata = {
  title: "Hệ thống cửa hàng",
  description: "2 cửa hàng Đồ Gỗ Trường Phát tại Long Xuyên và Châu Đốc, An Giang. Chỉ đường Google Maps, gọi hoặc Zalo 093 126 85 43.",
};

const truck = deliveryGallery[0];

export default function StoresPage() {
  return (
    <>
      <PageHero
        title="2 cửa hàng tại Long Xuyên & Châu Đốc"
        description="Ghé xem hàng trực tiếp, hoặc gọi trước để được tư vấn mẫu và giao tận nhà."
        image={banners.storefront}
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Cửa hàng" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.phone.tel} variant="light" size="lg">
            <PhoneIcon className="size-5" /> {site.phone.display}
          </ButtonLink>
          <ButtonLink href={site.zalo} variant="ghost-light" size="lg">
            <ZaloIcon className="size-6" /> Chat Zalo
          </ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="ban-do-title" className="bg-white py-15 md:py-20 lg:py-24">
        <Container>
          <SectionHeading id="ban-do-title" title="Chọn cửa hàng gần nhà anh/chị" />
          <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
            {stores.map((s, i) => (
              <StoreCard key={s.id} store={s} index={i} mapHeight="h-72 sm:h-80 lg:h-[420px]" />
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="giao-tan-nha-title" className="bg-cream-200 py-15 md:py-20 lg:py-24">
        <Container className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div data-reveal="left" className="relative aspect-[4/3] overflow-hidden rounded-[12px]">
            <Image src={truck.src} alt={truck.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="reveal-zoom object-cover" />
          </div>
          <div data-reveal="right">
            <h2 id="giao-tan-nha-title" className="text-[28px] font-bold leading-[1.18] tracking-[-0.015em] text-wood-900 sm:text-[34px] lg:text-[40px]">
              {noOrphan("Không tiện ghé? Trường Phát giao tận nơi")}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-[17px]">
              {noOrphan("Chọn mẫu qua điện thoại, Zalo hoặc Facebook. Cửa hàng miễn phí vận chuyển và lắp đặt tận nhà cho anh/chị.")}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={site.facebook} size="lg">
                <FacebookIcon className="size-5" /> Xem mẫu trên Facebook
              </ButtonLink>
              <ButtonLink href="/san-pham" variant="outline" size="lg">
                Xem sản phẩm
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

    </>
  );
}
