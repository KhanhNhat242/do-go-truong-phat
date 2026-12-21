// FR-02 — Khối khuyến mãi Tết & trả góp. Nền đỏ chỉ dùng ở đây (RULES R5.2).
import type { CSSProperties } from "react";
import { site, tetPromo } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { CardIcon, PhoneIcon, TruckIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";
import { PromoCalculator } from "./PromoCalculator";

export function PromoBlock({ showMoreLink = true }: { showMoreLink?: boolean }) {
  return (
    <section
      id="khuyen-mai-tet"
      aria-labelledby="km-tet-title"
      className="relative overflow-hidden bg-promo-red py-14 text-white lg:py-22"
    >
      <Container className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 xl:gap-24">
        <div>
          <h2 id="km-tet-title" data-reveal="up" className="text-[30px] font-extrabold leading-[1.15] tracking-[-0.015em] sm:text-[38px] lg:text-[46px]">
            {noOrphan(`${tetPromo.title}: mua càng nhiều, giảm càng nhiều`)}
          </h2>

          <div className="mt-7 grid grid-cols-2 gap-3.5 sm:gap-4 lg:mt-9">
            {tetPromo.tiers.map((t, i) => (
              <div
                key={t.percent}
                data-reveal="zoom"
                style={{ "--reveal-delay": `${i * 120}ms` } as CSSProperties}
                className="rounded-[12px] bg-promo-red-dark p-4 sm:p-6"
              >
                <p className="text-[15px] font-medium text-white sm:text-base">{t.label}</p>
                <p className="mt-1 flex items-baseline gap-1.5 font-extrabold">
                  <span className="text-[15px] text-white sm:text-lg">Giảm</span>
                  <span className="text-[44px] leading-none tracking-tight text-promo-yellow sm:text-[64px]">{t.percent}%</span>
                </p>
              </div>
            ))}
          </div>

          <ul className="mt-6 flex flex-wrap gap-2.5" data-reveal="up">
            <li className="inline-flex min-h-10 items-center gap-2 rounded-full bg-promo-yellow px-4 text-[15px] font-bold text-wood-900">
              <CardIcon className="size-[18px]" /> {tetPromo.installment}
            </li>
            <li className="inline-flex min-h-10 items-center gap-2 rounded-full bg-promo-yellow px-4 text-[15px] font-bold text-wood-900">
              <TruckIcon className="size-[18px]" /> {tetPromo.freeShipping}
            </li>
          </ul>
          <p className="mt-4 text-[15px] text-white" data-reveal="up">
            {noOrphan("Mức giảm không cộng dồn. Thời gian áp dụng và điều kiện trả góp: vui lòng liên hệ cửa hàng.")}
          </p>

          <div className="mt-7 flex flex-wrap gap-3" data-reveal="up">
            <ButtonLink href={site.phone.tel} variant="promo" size="lg">
              <PhoneIcon className="size-5" /> Gọi nhận ưu đãi
            </ButtonLink>
            {showMoreLink && (
              <ButtonLink href="/khuyen-mai" variant="ghost-light" size="lg">
                Xem chi tiết khuyến mãi
              </ButtonLink>
            )}
          </div>
        </div>

        <div data-reveal="right" className="lg:justify-self-end lg:w-full lg:max-w-[460px]">
          <PromoCalculator />
        </div>
      </Container>
    </section>
  );
}
