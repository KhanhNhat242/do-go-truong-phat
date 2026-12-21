// /khuyen-mai — KM Tết & Trả góp 0% & chính sách sỉ (FR-02, REQUIREMENTS 5.5, 8.2)
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { banners, promoNavLabel, site, stats, tetPromo } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { PromoCalculator } from "@/components/promo/PromoCalculator";
import { CheckIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { formatVND } from "@/lib/format";
import { noOrphan } from "@/lib/text";

// Nội dung đổi theo cờ bật/tắt KM Tết (data/site.ts → tetPromo.enabled)
export const metadata: Metadata = tetPromo.enabled
  ? {
      title: "Khuyến mãi Tết & trả góp 0%",
      description:
        "Khuyến mãi Tết: hoá đơn trên 20 triệu giảm 3%, trên 30 triệu giảm 5%. Trả góp 0%, miễn phí vận chuyển và lắp đặt.",
    }
  : {
      title: "Trả góp 0% & mua sỉ",
      description: "Trả góp 0%, miễn phí vận chuyển và lắp đặt. Bán sỉ và lẻ cho thợ, đại lý, cửa hàng nhỏ.",
    };

const [tier1, tier2] = tetPromo.tiers;
const rows = [
  { range: `Từ ${formatVND(tier1.over)} trở xuống`, percent: 0 },
  { range: `Trên ${formatVND(tier1.over)} đến ${formatVND(tier2.over)}`, percent: tier1.percent },
  { range: `Trên ${formatVND(tier2.over)}`, percent: tier2.percent },
];

// Nhóm mua sỉ theo phiếu: thợ, đại lý, cửa hàng nhỏ (REQUIREMENTS mục 6)
const wholesaleFor = [
  { title: "Thợ", text: "Lấy hàng cho công trình xây, sửa nhà của khách." },
  { title: "Đại lý", text: "Nhập hàng có sẵn hoặc đặt đóng theo số lượng." },
  { title: "Cửa hàng nhỏ", text: "Bổ sung mẫu giường, tủ, bàn ghế gỗ để bán lẻ." },
];

export default function PromoPage() {
  return (
    <>
      <PageHero
        tone={tetPromo.enabled ? "promo" : "image"}
        image={tetPromo.enabled ? undefined : banners.showroom}
        title={tetPromo.enabled ? "Khuyến mãi Tết – giảm đến 5% hoá đơn" : "Trả góp 0%, giao lắp miễn phí, bán sỉ"}
        description={
          tetPromo.enabled
            ? `${tier1.label} giảm ${tier1.percent}%, ${tier2.label.toLowerCase()} giảm ${tier2.percent}%. ${tetPromo.installment}, ${tetPromo.freeShipping.toLowerCase()}.`
            : `${tetPromo.installment}, ${tetPromo.freeShipping.toLowerCase()}. Bán sỉ và lẻ cho thợ, đại lý, cửa hàng nhỏ.`
        }
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: promoNavLabel }]}
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.phone.tel} variant={tetPromo.enabled ? "promo" : "light"} size="lg">
            <PhoneIcon className="size-5" /> Gọi nhận ưu đãi
          </ButtonLink>
          <ButtonLink href="#mua-si" variant="ghost-light" size="lg">
            Chính sách mua sỉ
          </ButtonLink>
        </div>
      </PageHero>

      {/* Bậc giảm + công cụ ước tính — chỉ khi KM Tết đang bật */}
      {tetPromo.enabled && (
      <section aria-labelledby="bac-giam-title" className="bg-white py-15 md:py-20 lg:py-24">
        <Container className="grid items-start gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-16 xl:gap-24">
          <div>
            <SectionHeading
              id="bac-giam-title"
              title="Hoá đơn càng lớn, giảm càng nhiều"
              description="Mức giảm tính trên tổng hoá đơn, áp dụng một mức cao nhất đạt được, không cộng dồn."
            />
            <div data-reveal="up" className="overflow-hidden rounded-[12px] border border-line">
              <table className="w-full text-left text-base">
                <caption className="sr-only">Bảng mức giảm theo giá trị hoá đơn</caption>
                <thead className="bg-cream-200 text-wood-900">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-bold sm:px-6">Tổng hoá đơn</th>
                    <th scope="col" className="whitespace-nowrap px-4 py-3.5 text-right font-bold sm:px-6">Mức giảm</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.range} className="border-t border-line">
                      <td className="px-4 py-5 sm:px-6">{r.range}</td>
                      <td className="px-4 py-5 text-right font-extrabold sm:px-6">
                        {r.percent ? <span className="text-[28px] leading-none text-promo-red sm:text-[36px]">{r.percent}%</span> : <span className="text-muted">—</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-[14px] text-muted">
              {noOrphan("Thời gian áp dụng chương trình: vui lòng liên hệ cửa hàng để biết chính xác.")}
            </p>
          </div>

          <div data-reveal="right" className="lg:sticky lg:top-28">
            <div className="rounded-[12px] border border-line">
              <PromoCalculator />
            </div>
          </div>
        </Container>
      </section>
      )}

      {/* Trả góp & miễn phí giao lắp */}
      <section aria-labelledby="tra-gop-title" className="bg-cream-200 py-15 md:py-20 lg:py-24">
        <Container>
          <h2 id="tra-gop-title" className="sr-only">Trả góp 0%, giao và lắp miễn phí</h2>
          <div className="grid gap-8 md:grid-cols-2 md:gap-0">
            {[
              {
                title: tetPromo.installment,
                text: "Mua trước, trả dần mà không lo lãi suất. Liên hệ cửa hàng để được tư vấn kỳ hạn và hồ sơ trả góp.",
              },
              {
                title: tetPromo.freeShipping,
                text: "Trường Phát giao hàng và lắp đặt tận nhà cho anh/chị. Liên hệ cửa hàng để biết khu vực áp dụng.",
              },
            ].map(({ title, text }, i) => (
              <div
                key={title}
                data-reveal="up"
                style={{ "--reveal-delay": `${i * 120}ms` } as CSSProperties}
                className={i ? "md:border-l md:border-wood-300/70 md:pl-10 lg:pl-14" : "md:pr-10 lg:pr-14"}
              >
                <h3 className="text-2xl font-bold text-wood-900 sm:text-[28px]">{title}</h3>
                <p className="mt-3 max-w-lg text-base text-muted sm:text-[17px]">{noOrphan(text)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Mua sỉ — TODO(sale): Q11 — chính sách giá sỉ (điều kiện số lượng) */}
      <section id="mua-si" aria-labelledby="mua-si-title" className="scroll-mt-20 bg-white py-15 md:py-20 lg:py-24">
        <Container className="grid items-center gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
          <div data-reveal="left">
            <h2 id="mua-si-title" className="text-[28px] font-bold leading-[1.18] tracking-[-0.015em] text-wood-900 sm:text-[34px] lg:text-[40px]">
              {noOrphan("Mua sỉ cho thợ, đại lý, cửa hàng")}
            </h2>
            <p className="mt-3 text-base text-muted sm:text-[17px]">
              {noOrphan("Trường Phát bán sỉ và lẻ, có hàng sẵn và nhận đặt đóng số lượng. Liên hệ để nhận báo giá sỉ theo số lượng cụ thể.")}
            </p>
            <ul className="mt-5 space-y-2.5 text-[15px] sm:text-base">
              {[`${stats.storeCount} cửa hàng Long Xuyên & Châu Đốc`, "Hàng có sẵn, nhận đặt theo yêu cầu", tetPromo.freeShipping].map((t) => (
                <li key={t} className="flex gap-3">
                  <CheckIcon className="mt-1 size-4 shrink-0 text-wood-700" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href={site.zalo} size="lg">
                <ZaloIcon className="size-6" /> Nhắn Zalo báo giá sỉ
              </ButtonLink>
              <ButtonLink href={site.phone.tel} variant="outline" size="lg">
                <PhoneIcon className="size-5" /> {site.phone.display}
              </ButtonLink>
            </div>
          </div>
          <ul className="border-t border-line">
            {wholesaleFor.map(({ title, text }, i) => (
              <li
                key={title}
                data-reveal="up"
                style={{ "--reveal-delay": `${i * 100}ms` } as CSSProperties}
                className="grid gap-1 border-b border-line py-5 sm:grid-cols-[180px_1fr] sm:gap-6 sm:py-6"
              >
                <h3 className="text-xl font-bold text-wood-900">{title}</h3>
                <p className="text-base text-muted">{noOrphan(text)}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand title={tetPromo.enabled ? "Sắm đồ gỗ đón Tết, gọi ngay để nhận ưu đãi" : undefined} />
    </>
  );
}
