// FR-02 — Tấm vé khuyến mãi (dùng trong PromoBlock). Chỉ xuất hiện trong khối KM Tết nền đỏ (RULES R5.2).
// Hình vé: khung đỏ đậm (4 góc cắt lõm thật bằng CSS mask .ticket-cut), ruột kem có góc khuyết, vạch xé nét đứt có khuyết tròn 2 đầu.
// Bố cục theo bề rộng của chính vé (container query): ≥ 32rem nằm ngang, hẹp hơn thì cuống xuống đáy.
// Màu: chữ nâu đậm trên kem; số % đỏ trên kem (5.5:1); con dấu nền vàng chữ nâu đậm (~8:1) theo bảng 9.1.
import type { ReactNode } from "react";

type Props = {
  /** id duy nhất, dùng cho đường tròn chữ của con dấu */
  id: string;
  /** Chữ dọc ở cuống trái */
  side: string;
  /** Dòng nhỏ có đường kẻ hai bên, phía trên tiêu đề */
  caption: string;
  /** Tiêu đề lớn; dấu "&" được làm nhạt */
  title: string;
  /** Hai vế của dòng thông tin giữa */
  info: [ReactNode, ReactNode];
  /** Ô giữa dòng thông tin: "&" hoặc icon */
  mid: ReactNode;
  /** Dòng đáy */
  foot: ReactNode;
  /** Chữ chạy vòng quanh con dấu (trang trí, đã có trong nội dung khác) */
  sealRing: string;
  /** 2 dòng giữa con dấu */
  sealText: [string, string];
  /** Dòng dưới con dấu (vd SĐT) */
  stubNote: string;
};

/** Khuyết tròn: đặt chồng lên mép, cùng màu nền phía sau để "cắt" vào vé */
const notch = "pointer-events-none absolute size-5 rounded-full @lg:size-6";

export function PromoTicket({ id, side, caption, title, info, mid, foot, sealRing, sealText, stubNote }: Props) {
  return (
    <div className="@container grid">
      <div className="ticket-cut relative grid bg-promo-red-dark p-2.5 @lg:p-3">
        <div className="relative flex overflow-hidden bg-cream-100 text-wood-900">
          {/* 4 góc khuyết của ruột vé (màu khung) */}
          <span aria-hidden className={`${notch} -left-2.5 -top-2.5 bg-promo-red-dark`} />
          <span aria-hidden className={`${notch} -right-2.5 -top-2.5 bg-promo-red-dark`} />
          <span aria-hidden className={`${notch} -bottom-2.5 -left-2.5 bg-promo-red-dark`} />
          <span aria-hidden className={`${notch} -bottom-2.5 -right-2.5 bg-promo-red-dark`} />

          {/* ----- Cuống trái: chữ dọc ----- */}
          <div className="flex w-11 shrink-0 rotate-180 items-center justify-center gap-3 border-l-[1.5px] border-dashed border-wood-500 py-6 text-[13px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap [writing-mode:vertical-rl] @lg:w-12">
            <span aria-hidden>•</span>
            <span>{side}</span>
            <span aria-hidden>•</span>
          </div>

          <div className="flex min-w-0 flex-1 flex-col @lg:flex-row">
            {/* ----- Nội dung chính ----- */}
            <div className="flex min-w-0 flex-1 flex-col text-center">
              <div className="flex flex-1 flex-col px-3 pb-4 pt-6 @lg:px-5 @lg:pt-7">
                <p className="flex items-center gap-2.5 text-[13px] font-semibold uppercase leading-none tracking-[0.12em] whitespace-nowrap before:h-px before:flex-1 before:bg-wood-500 after:h-px after:flex-1 after:bg-wood-500 @lg:text-[14px]">
                  {caption}
                </p>
                <h3 className="flex flex-1 items-center justify-center pt-4 text-[clamp(30px,11cqw,40px)] font-extrabold uppercase leading-[1.1] tracking-[-0.01em] text-promo-red @lg:pt-3 @lg:text-[clamp(34px,7.4cqw,56px)] @lg:whitespace-nowrap">
                  <span>
                    {title.split("&").map((part, i) => (
                      <span key={i}>
                        {i > 0 && <span className="font-medium text-wood-900/70">&amp;</span>}
                        {part}
                      </span>
                    ))}
                  </span>
                </h3>
              </div>

              <div className="flex items-stretch border-y border-wood-500 text-[14px] font-semibold uppercase leading-tight tracking-[0.02em] @lg:text-[15px]">
                <span className="flex flex-1 items-center justify-center px-2 py-3 @lg:py-3.5">{info[0]}</span>
                <span className="flex w-11 shrink-0 items-center justify-center border-x border-wood-500 text-2xl font-bold leading-none @lg:w-14 [&_svg]:size-6">
                  {mid}
                </span>
                <span className="flex flex-1 items-center justify-center px-2 py-3 @lg:py-3.5">{info[1]}</span>
              </div>

              <p className="flex items-center justify-center gap-2 px-3 pb-5 pt-4 text-[14px] font-medium leading-snug @lg:px-5 @lg:text-[15px]">
                <span aria-hidden className="h-px w-6 shrink-0 bg-wood-500" />
                <span>{foot}</span>
                <span aria-hidden className="h-px w-6 shrink-0 bg-wood-500" />
              </p>
            </div>

            {/* ----- Cuống xé: con dấu + SĐT. Vạch xé nét đứt, khuyết tròn 2 đầu ----- */}
            <div className="relative flex shrink-0 items-center justify-center gap-5 border-t-[1.5px] border-dashed border-wood-500 px-4 py-5 @lg:w-[30%] @lg:flex-col @lg:gap-3 @lg:border-l-[1.5px] @lg:border-t-0 @lg:px-3">
              <span
                aria-hidden
                className={`${notch} hidden bg-promo-red-dark @lg:-top-2.5 @lg:left-0 @lg:block @lg:-translate-x-1/2`}
              />
              <span
                aria-hidden
                className={`${notch} -right-2.5 top-0 -translate-y-1/2 bg-promo-red-dark @lg:-bottom-2.5 @lg:left-0 @lg:right-auto @lg:top-auto @lg:-translate-x-1/2 @lg:translate-y-0`}
              />

              <div className="relative w-[104px] shrink-0 @lg:w-[min(150px,78%)]">
                <svg aria-hidden viewBox="0 0 100 100" className="w-full" fill="currentColor">
                  <path id={`${id}-ring`} d="M50 50m0 42a42 42 0 1 1 0-84a42 42 0 1 1 0 84" fill="none" />
                  <text fontSize="8.4" fontWeight="600" letterSpacing="0.5">
                    <textPath href={`#${id}-ring`} textLength="258" lengthAdjust="spacing">
                      {sealRing}
                    </textPath>
                  </text>
                </svg>
                <p className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full bg-promo-yellow text-center font-extrabold uppercase leading-[1.05] text-wood-900">
                  <span className="text-[13px] @lg:text-[14px]">{sealText[0]}</span>
                  <span className="text-[22px] @lg:text-[26px]">{sealText[1]}</span>
                </p>
              </div>
              <p className="text-[15px] font-bold tracking-[0.04em] whitespace-nowrap">{stubNote}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
