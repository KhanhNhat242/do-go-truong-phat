// Trang chủ – Section 1: Hero (vừa 1 màn hình). REQUIREMENTS mục 4, 6, 7, 9.4.
// Bố cục theo ảnh mẫu (yêu cầu chủ dự án 21/12/2026):
// - Trái (nền kem nhạt): dòng nhỏ chữ hoa + tiêu đề lớn, mô tả, CTA, hàng liên hệ ở đáy.
// - Phải: ảnh lớn ~62% bề ngang, cạnh trái là một cung tròn lớn (clip-path ellipse) kèm 1 đường cung mảnh bên ngoài.
// - Huy hiệu tròn "Giảm đến 5%" (chỉ khi tetPromo.enabled, màu KM theo bảng 9.1) + nút mạng xã hội góc dưới phải ảnh.
import Image from "next/image";
import Link from "next/link";
import { hero, site, tetPromo } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, FacebookIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";
import { FoldText } from "@/components/ui/FoldText";
import { HeroParallax } from "./HeroParallax";

/** Viền răng cưa của huy hiệu: đa giác 120 điểm, bán kính dao động theo 20 "răng" */
const SCALLOP = Array.from({ length: 120 }, (_, i) => {
  const a = (i / 120) * Math.PI * 2;
  const r = 47 + 3 * Math.cos(20 * a);
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

const maxPercent = Math.max(...tetPromo.tiers.map((t) => t.percent));

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-cream-100">
      <Container className="flex h-[calc(100svh-64px-56px)] min-h-[520px] flex-col pt-6 sm:pt-8 lg:h-[calc(100svh-76px)] lg:max-h-[860px] lg:min-h-[620px] lg:justify-center lg:py-12">
        {/* ===== Cột chữ */}
        <div className="relative z-10 shrink-0 lg:flex lg:h-full lg:max-w-[min(calc(38vw-80px),480px)] lg:flex-col lg:justify-center">
          <h1 id="hero-title" className="animate-hero-in text-wood-900">
            <span className="block text-[15px] font-medium uppercase tracking-[0.06em] sm:text-lg lg:text-[clamp(16px,1.55vw,26px)]">
              Hàng có sẵn &amp; trả góp 0%
            </span>
            <span className="mt-1 block whitespace-nowrap text-[42px] font-extrabold uppercase leading-[1] tracking-[-0.02em] text-wood-700 min-[400px]:text-[46px] sm:text-[64px] lg:mt-2 lg:text-[clamp(40px,3.9vw,76px)] 2xl:text-[min(60px,7svh)]">
              {/* Hiệu ứng gấp giấy (React Bits FoldText): cỡ/độ đậm/giãn chữ giữ theo class của span này */}
              <FoldText
                text="Nội thất gỗ"
                foldStyle="paper"
                splitBy="char"
                hinge="top"
                trigger="scroll"
                foldAngle={92}
                duration={0.65}
                stagger={0.045}
                staggerFrom="start"
                ease="power3.out"
                loopDelay={1.4}
                hoverRefold
                refoldRadius={140}
                refoldAngle={45}
                perspective={700}
                creaseShading={0.55}
                fontSize="inherit"
                fontWeight="inherit"
                style={{ lineHeight: "inherit", letterSpacing: "inherit", whiteSpace: "nowrap" }}
              />
            </span>
          </h1>

          <p
            className="animate-hero-in mt-3 max-w-md text-base text-muted sm:text-lg lg:mt-5 lg:text-base xl:text-[17px]"
            style={{ animationDelay: "80ms" }}
          >
            {noOrphan(
              "Giường, tủ quần áo, bàn ghế gỗ cho gia đình An Giang. Miễn phí giao và lắp tận nhà, bảo hành đến 5 năm.",
            )}
          </p>

          <div
            className="animate-hero-in mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-2 sm:gap-x-3 lg:mt-7"
            style={{ animationDelay: "160ms" }}
          >
            <ButtonLink href="/san-pham" size="lg" className="max-sm:px-4 lg:min-h-11 lg:px-5 lg:text-[15px]">
              Xem sản phẩm <ArrowRightIcon className="size-5" />
            </ButtonLink>
            <ButtonLink
              href="/dong-do-theo-yeu-cau"
              variant="outline"
              size="lg"
              className="max-sm:hidden lg:min-h-11 lg:px-5 lg:text-[15px]"
            >
              Đặt đóng theo yêu cầu
            </ButtonLink>
          </div>
        </div>

        {/* ===== Ảnh lớn bên phải: cạnh trái là cung tròn. Mobile: dưới cột chữ, cạnh trên là cung */}
        <div
          className="animate-hero-in relative -mx-4 mt-5 min-h-[190px] flex-1 sm:-mx-6 lg:absolute lg:inset-y-0 lg:right-0 lg:mx-0 lg:mt-0 lg:w-[62%]"
          style={{ animationDelay: "120ms" }}
        >
          {/* Đường cung mảnh bao ngoài (desktop): cùng tâm với cung cắt ảnh, lệch ra 16px */}
          <div aria-hidden className="pointer-events-none absolute inset-0 hidden overflow-hidden lg:block">
            <div className="absolute left-[calc(3%-16px)] top-[calc(-75%-16px)] h-[calc(300%+32px)] w-[calc(194%+32px)] rounded-[50%] border-2 border-wood-300" />
          </div>

          {/* Khung cắt cung tròn đứng yên; chỉ ảnh bên trong dịch nhẹ theo chuột (HeroParallax) */}
          <HeroParallax className="absolute inset-0 overflow-hidden [clip-path:ellipse(150%_100%_at_65%_100%)] lg:[clip-path:ellipse(97%_150%_at_100%_75%)]">
            <Image
              src={hero.main.src}
              alt={hero.main.alt}
              fill
              preload
              sizes="(min-width: 1024px) 62vw, 100vw"
              className="object-cover object-[50%_60%]"
            />
          </HeroParallax>

          {/* Huy hiệu khuyến mãi (chỉ khi KM Tết bật) */}
          {tetPromo.enabled && (
            <Link
              href="/khuyen-mai"
              aria-label={`${tetPromo.title}: giảm đến ${maxPercent}%. Xem chi tiết`}
              className="press absolute right-3 top-3 grid size-[92px] place-items-center text-white sm:right-5 sm:top-5 sm:size-[118px] lg:right-[4%] lg:top-[7%] lg:size-[clamp(120px,10vw,164px)]"
            >
              {/* Lớp nổi bồng bềnh tách khỏi Link để không đè transform của .press */}
              <span className="badge-bob absolute inset-0 grid place-items-center">
              <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 size-full text-promo-red">
                <polygon points={SCALLOP} fill="currentColor" />
                <circle cx="50" cy="50" r="38" fill="none" stroke="white" strokeOpacity="0.6" strokeWidth="1" strokeDasharray="2 2" />
              </svg>
              <span className="relative flex flex-col items-center text-center font-bold uppercase leading-none">
                <span className="text-[11px] tracking-[0.06em] sm:text-[13px] lg:text-[clamp(13px,1vw,16px)]">Giảm đến</span>
                <span className="mt-0.5 text-[30px] font-extrabold text-promo-yellow sm:text-[40px] lg:text-[clamp(40px,3.4vw,56px)]">
                  {maxPercent}%
                </span>
                <span className="mt-0.5 text-[11px] tracking-[0.06em] sm:text-[13px] lg:text-[clamp(13px,1vw,16px)]">Dịp Tết</span>
              </span>
              </span>
            </Link>
          )}

          {/* Nút mạng xã hội góc dưới phải ảnh (desktop) */}
          <ul className="absolute bottom-[5%] right-[4%] hidden gap-2 lg:flex">
            <li>
              <a
                href={site.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Đồ Gỗ Trường Phát"
                className="press grid size-11 place-items-center rounded-full bg-white/90 text-wood-900 hover:bg-white"
              >
                <FacebookIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                href={site.zalo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat Zalo"
                className="press grid size-11 place-items-center rounded-full bg-white/90 text-wood-900 hover:bg-white"
              >
                <ZaloIcon className="size-5" />
              </a>
            </li>
            <li>
              <a
                href={site.phone.tel}
                aria-label={`Gọi ${site.phone.display}`}
                className="press grid size-11 place-items-center rounded-full bg-white/90 text-wood-900 hover:bg-white"
              >
                <PhoneIcon className="size-5" />
              </a>
            </li>
          </ul>
        </div>
      </Container>
    </section>
  );
}
