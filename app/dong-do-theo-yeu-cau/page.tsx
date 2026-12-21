// /dong-do-theo-yeu-cau — Quy trình + Form đặt đóng (FR-01, REQUIREMENTS 5.4)
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { banners, customGallery, site, stats, tetPromo } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/layout/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CustomOrderForm } from "@/components/forms/CustomOrderForm";
import { CheckIcon, HammerIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

export const metadata: Metadata = {
  title: "Đóng đồ gỗ theo yêu cầu",
  description:
    "Nhận đóng giường, tủ, bàn thờ, bàn học... theo kích thước và màu gỗ anh/chị muốn. Miễn phí vận chuyển và lắp đặt, bảo hành đến 5 năm.",
};

const steps = [
  { title: "Gửi yêu cầu", text: "Điền form, gọi hoặc nhắn Zalo kèm ảnh mẫu và kích thước mong muốn." },
  { title: "Tư vấn & báo giá", text: "Trường Phát liên hệ lại, tư vấn mẫu, màu gỗ phù hợp và báo giá." },
  { title: "Chốt mẫu & đóng hàng", text: "Thống nhất mẫu, kích thước rồi tiến hành đóng theo đúng yêu cầu." },
  { title: "Giao & lắp tận nhà", text: "Miễn phí vận chuyển và lắp đặt, bảo hành đến 5 năm." },
];

const perks = [
  "Đóng theo kích thước phòng và màu gỗ anh/chị chọn",
  "Có thể gửi ảnh mẫu tham khảo để đóng tương tự",
  `${tetPromo.freeShipping}`,
  `${stats.warranty}, ${tetPromo.installment.toLowerCase()}`,
  "Nhận đơn sỉ cho thợ, đại lý, cửa hàng nhỏ",
];

export default function CustomOrderPage() {
  return (
    <>
      <PageHero
        title="Đóng đồ gỗ theo yêu cầu"
        description="Giường, tủ, bàn thờ, bàn học, kệ... đóng theo đúng kích thước và màu gỗ gia đình mong muốn."
        image={banners.workshop}
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Đóng theo yêu cầu" }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="#dat-dong" variant="light" size="lg">
            <HammerIcon className="size-5" /> Điền form đặt đóng
          </ButtonLink>
          <ButtonLink href={site.phone.tel} variant="ghost-light" size="lg">
            <PhoneIcon className="size-5" /> {site.phone.display}
          </ButtonLink>
        </div>
      </PageHero>

      {/* Quy trình */}
      <section aria-labelledby="quy-trinh-title" className="bg-white py-15 md:py-20 lg:py-24">
        <Container>
          <SectionHeading id="quy-trinh-title" title="Đặt đóng theo 4 bước" />
          <ol className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ title, text }, i) => (
              <li
                key={title}
                data-reveal="up"
                style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
                className="border-t-2 border-wood-900 pt-5"
              >
                <p className="text-[15px] font-semibold text-wood-700">Bước {i + 1}</p>
                <h3 className="mt-1 text-xl font-bold text-wood-900">{title}</h3>
                <p className="mt-2 text-base text-muted">{noOrphan(text)}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Form đặt đóng */}
      <section id="dat-dong" aria-labelledby="form-title" className="scroll-mt-20 bg-cream-200 py-15 md:py-20 lg:py-24">
        <Container className="grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14 xl:gap-20">
          <div data-reveal="left" className="flex flex-col lg:sticky lg:top-24 lg:self-start">
            <h2 id="form-title" className="text-[28px] font-bold leading-[1.18] tracking-[-0.015em] text-wood-900 sm:text-[34px] lg:text-[40px]">
              {noOrphan("Gửi yêu cầu, nhận tư vấn và báo giá")}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-[17px]">
              {noOrphan("Điền vài thông tin cơ bản, Trường Phát sẽ tư vấn mẫu và màu gỗ hợp với nhà anh/chị.")}
            </p>
            <ul className="mt-6 space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex gap-3 text-base">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-wood-700" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-8 border-t border-wood-300/70 pt-6">
              <p className="font-semibold text-wood-900">Muốn trao đổi nhanh?</p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <ButtonLink href={site.phone.tel}>
                  <PhoneIcon className="size-[18px]" /> {site.phone.display}
                </ButtonLink>
                <ButtonLink href={site.zalo} variant="outline">
                  <ZaloIcon className="size-5" /> Zalo
                </ButtonLink>
              </div>
            </div>
          </div>

          <div data-reveal="right" className="rounded-[12px] border border-line bg-white p-5 sm:p-8 lg:p-10">
            <CustomOrderForm />
          </div>
        </Container>
      </section>

      {/* Mẫu tham khảo */}
      <section aria-labelledby="mau-title" className="bg-white py-15 md:py-20 lg:py-24">
        <Container>
          <SectionHeading
            id="mau-title"
            title="Một số mẫu Trường Phát đã làm"
            description="Bàn học, bàn trang điểm, giường tầng, kệ, tủ... Gửi ảnh mẫu tương tự để được tư vấn."
          />
          <GalleryGrid items={customGallery} visible={8} layout="grid" />
        </Container>
      </section>
    </>
  );
}
