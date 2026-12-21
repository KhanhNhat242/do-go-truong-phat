// Trang chủ – Section 1: Hero (vừa 1 màn hình). REQUIREMENTS mục 4, 6, 7.
import Image from "next/image";
import Link from "next/link";
import { hero, stats } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="bg-white">
      <Container className="flex h-[calc(100svh-64px-56px)] min-h-[520px] flex-col gap-6 py-6 sm:py-8 lg:grid lg:h-[calc(100svh-76px)] lg:max-h-[1000px] lg:min-h-[620px] lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-12 lg:py-12 xl:gap-20">
        {/* ===== Cột chữ */}
        <div className="shrink-0">
          <h1
            id="hero-title"
            className="animate-hero-in text-[30px] font-extrabold leading-[1.1] tracking-[-0.025em] text-wood-900 min-[400px]:text-[34px] sm:text-[46px] lg:text-[44px] xl:text-[56px] 2xl:text-[66px]"
          >
            <span className="block whitespace-nowrap">Nội thất gỗ bền đẹp</span>
            <span className="block whitespace-nowrap">Hàng có sẵn,</span>
            <span className="block whitespace-nowrap">trả góp 0%</span>
          </h1>

          <p
            className="animate-hero-in mt-4 max-w-xl text-base text-muted sm:text-lg lg:mt-6 lg:text-[19px]"
            style={{ animationDelay: "80ms" }}
          >
            {noOrphan(
              "Giường, tủ quần áo, bàn ghế gỗ cho gia đình An Giang. Miễn phí giao và lắp tận nhà, bảo hành đến 5 năm.",
            )}
          </p>

          <div className="animate-hero-in mt-5 flex flex-wrap items-center gap-3 lg:mt-8" style={{ animationDelay: "160ms" }}>
            <ButtonLink href="/san-pham" size="lg">
              Xem sản phẩm <ArrowRightIcon className="size-5" />
            </ButtonLink>
            <ButtonLink href="/dong-do-theo-yeu-cau" variant="outline" size="lg" className="max-sm:hidden">
              Đặt đóng theo yêu cầu
            </ButtonLink>
            <Link
              href="/khuyen-mai#mua-si"
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap px-1 text-[15px] font-semibold text-wood-700 underline decoration-wood-300 underline-offset-[6px] transition hover:decoration-wood-700"
            >
              Mua sỉ / Đại lý <ArrowRightIcon className="size-4" />
            </Link>
          </div>

          {/* Uy tín – số liệu đúng nguyên văn phiếu, trình bày bằng chữ (không hộp số liệu) */}
          <p
            className="animate-hero-in mt-6 hidden max-w-xl border-t border-line pt-5 text-[15px] leading-relaxed text-muted sm:block lg:mt-10"
            style={{ animationDelay: "240ms" }}
          >
            <strong className="font-bold text-wood-900">{stats.storeCount} cửa hàng</strong> ở Long Xuyên và Châu Đốc.
            {" "}Page Facebook{" "}
            <strong className="font-bold text-wood-900">{stats.followers} người theo dõi</strong>,{" "}
            <strong className="whitespace-nowrap font-bold text-wood-900">
              {stats.recommendPercent} đề xuất ({stats.reviewCount} đánh giá)
            </strong>
            .
          </p>
        </div>

        {/* ===== Ảnh thật: lưới thẳng, không chồng lớp / không bay */}
        <div className="animate-hero-in relative min-h-[200px] flex-1 lg:h-full lg:max-h-[720px]" style={{ animationDelay: "120ms" }}>
          <div className="absolute inset-0 grid gap-3 lg:grid-cols-[1.55fr_1fr] lg:grid-rows-2">
            <div className="relative overflow-hidden rounded-[12px] bg-cream-200 lg:row-span-2">
              <Image
                src={hero.main.src}
                alt={hero.main.alt}
                fill
                preload
                sizes="(min-width: 1024px) 32vw, 100vw"
                className="object-cover object-[50%_60%]"
              />
            </div>
            <div className="relative hidden overflow-hidden rounded-[12px] bg-cream-200 lg:block">
              <Image src={hero.second.src} alt={hero.second.alt} fill sizes="20vw" className="object-cover" />
            </div>
            <div className="relative hidden overflow-hidden rounded-[12px] bg-cream-200 lg:block">
              <Image src={hero.third.src} alt={hero.third.alt} fill sizes="20vw" className="object-cover" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
