// Trang chủ – Section 1: Hero (vừa 1 màn hình). REQUIREMENTS mục 4, 6, 7, 9.4, FR-02.
// Bố cục theo ảnh mẫu banner cắt chéo (yêu cầu chủ dự án 23/12/2026):
// - Desktop: ảnh lớn tràn bên phải; khối nâu wood-700 bên trái, mép phải cắt chéo
//   (rộng 60% ở mép trên, 32% ở mép dưới); tam giác nâu nhỏ góc dưới phải chứa nút Facebook/Zalo/Gọi,
//   cạnh chéo của tam giác song song với mép chéo trái.
// - Trong khối nâu (chữ trắng): logo + tên, tiêu đề lớn, dòng ưu đãi, mô tả, 2 CTA, SĐT.
// - Mobile / tablet: khối nâu ở trên (ẩn logo, SĐT vì đã có ở header / thanh CTA đáy), ảnh bên dưới có mép trên cắt chéo.
// - Mép chéo trái và cạnh chéo tam giác góc dưới phải là mép giấy xé: dải trắng răng cưa giữa khối nâu và ảnh
//   (ngoại lệ R5.13 theo yêu cầu trực tiếp của chủ dự án 23/12/2026). Đường kẻ trắng hình chữ L ở góc trên trái
//   và góc dưới phải như mẫu. Không làm chấm, mũi tên trang trí.
// - Dòng "Giảm đến 5%" chỉ khi tetPromo.enabled; tắt thì hiện "Trả góp 0%" (REQUIREMENTS 9.1).
import Image from "next/image";
import { hero, site, tetPromo } from "@/data/site";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon, FacebookIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";
import { FoldText } from "@/components/ui/FoldText";
import { HeroParallax } from "./HeroParallax";

const maxPercent = Math.max(...tetPromo.tiers.map((t) => t.percent));

/** Lề trái/phải khớp với Container (1440px, 1600px từ 2xl) cho phần chữ đặt tuyệt đối */
const EDGE = "lg:px-[max(40px,calc((100vw-1440px)/2+40px))] 2xl:px-[max(56px,calc((100vw-1600px)/2+56px))]";

const socialBtn =
  "press grid size-11 place-items-center rounded-full bg-white text-wood-900 hover:bg-cream-100";

/* ===== Mép giấy xé: chuỗi điểm clip-path dọc một cạnh chéo, mỗi điểm lệch vài px theo số ngẫu nhiên có seed
   (cố định giữa các lần render). Cạnh tính bằng %, độ lệch bằng px nên răng cưa giữ cỡ thật ở mọi màn hình. */
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

type Pt = [number, number];

/**
 * Điểm trên đoạn from → to (đơn vị %), lệch theo trục `axis` một lượng px do `jag(r)` trả về.
 * Thỉnh thoảng có "vết rách" sâu hơn để mép trông như giấy xé tay.
 */
function tornEdge(from: Pt, to: Pt, steps: number, axis: "x" | "y", jag: (r: number) => number, seed: number) {
  const rand = seeded(seed);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = from[0] + (to[0] - from[0]) * t;
    const y = from[1] + (to[1] - from[1]) * t;
    const bite = rand() < 0.12 ? 1.8 : 1;
    const d = (jag(rand()) * bite).toFixed(1);
    pts.push(axis === "x" ? `calc(${x.toFixed(2)}% + ${d}px) ${y.toFixed(2)}%` : `${x.toFixed(2)}% calc(${y.toFixed(2)}% + ${d}px)`);
  }
  return pts.join(",");
}

// Desktop: mép chéo trái (60% mép trên → 32% mép dưới). Nâu răng cưa nhỏ, dải trắng lấn sang ảnh 5–16px.
// Điểm trên cùng của mép chéo lấy từ biến --tear-top (đặt ở section): trên desktop Hero nằm cả dưới header
// nên khối nâu phải đủ rộng ở mép trên để chứa logo + menu (menu dồn trái, không đè lên ảnh).
function leftTornEdge(steps: number, jag: (r: number) => number, seed: number) {
  const rand = seeded(seed);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const bite = rand() < 0.12 ? 1.8 : 1;
    const d = (jag(rand()) * bite).toFixed(1);
    pts.push(`calc(var(--tear-top) * ${(1 - t).toFixed(4)} + ${(32 * t).toFixed(2)}% + ${d}px) ${(100 * t).toFixed(2)}%`);
  }
  return pts.join(",");
}
const clipLeftBrown = `polygon(0 0,${leftTornEdge(90, (r) => -1 + r * 4, 11)},0 100%)`;
const clipLeftWhite = `polygon(0 0,${leftTornEdge(90, (r) => 6 + r * 7, 29)},0 100%)`;

// Desktop: tam giác góc dưới phải, cạnh chéo SONG SONG với mép chéo trái (cùng độ dốc var(--tear-top) − 32%
// trên toàn chiều cao). Bắt đầu ở mép phải tại CORNER_Y0% chiều cao, chạy xuống mép dưới. Dải trắng lấn sang trái (vào ảnh).
const CORNER_Y0 = 25;
function cornerTornEdge(steps: number, jag: (r: number) => number, seed: number) {
  const rand = seeded(seed);
  const pts: string[] = [];
  for (let i = 0; i <= steps; i++) {
    const y = CORNER_Y0 + ((100 - CORNER_Y0) * i) / steps;
    const k = ((y - CORNER_Y0) / 100).toFixed(4);
    const bite = rand() < 0.12 ? 1.8 : 1;
    const d = (jag(rand()) * bite).toFixed(1);
    pts.push(`calc(100% - (var(--tear-top) - 32%) * ${k} + ${d}px) ${y.toFixed(2)}%`);
  }
  return pts.join(",");
}
const clipCornerBrown = `polygon(${cornerTornEdge(40, (r) => 1 - r * 4, 47)},100% 100%)`;
const clipCornerWhite = `polygon(${cornerTornEdge(40, (r) => -(6 + r * 7), 83)},100% 100%)`;

// Mobile / tablet: mép trên của ảnh (trái 16% → phải 5%). Dải trắng lấn lên phía khối nâu.
const TOP_FROM: Pt = [0, 16];
const TOP_TO: Pt = [100, 5];
const clipTopImage = `polygon(${tornEdge(TOP_FROM, TOP_TO, 50, "y", (r) => -1 + r * 3, 101)},100% 100%,0 100%)`;
const clipTopWhite = `polygon(${tornEdge(TOP_FROM, TOP_TO, 50, "y", (r) => -(5 + r * 6), 131)},100% 100%,0 100%)`;

/** Đường kẻ trắng hình chữ L ở góc (như mẫu) */
const cornerLine = "pointer-events-none absolute z-20 hidden border-white/85 lg:block";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      data-header-blend
      style={{ ["--tear-top" as string]: "max(60%, var(--tear-top-min, 0px))" }}
      className="relative isolate overflow-hidden bg-wood-700 text-white lg:-mt-[77px]"
    >
      <div className="relative flex h-[calc(100svh-64px-56px)] min-h-[520px] flex-col lg:block lg:h-svh lg:max-h-[936px] lg:min-h-[696px]">
        {/* ===== Ảnh lớn. Desktop: 70% bên phải, phần trái bị khối nâu che. Mobile: dưới khối chữ, mép trên chéo */}
        <div
          className="animate-hero-in relative order-2 -mt-6 min-h-[190px] flex-1 lg:absolute lg:inset-y-0 lg:right-0 lg:mt-0 lg:w-[70%]"
          style={{ animationDelay: "80ms", ["--clip-top" as string]: clipTopImage }}
        >
          {/* Mobile: dải trắng xé phía sau mép trên ảnh */}
          <div aria-hidden className="absolute inset-0 bg-white lg:hidden" style={{ clipPath: clipTopWhite }} />
          <HeroParallax className="absolute inset-0 overflow-hidden [clip-path:var(--clip-top)] lg:[clip-path:none]">
            <Image
              src={hero.main.src}
              alt={hero.main.alt}
              fill
              preload
              sizes="(min-width: 1024px) 70vw, 100vw"
              className="object-cover object-[50%_60%] lg:object-[70%_60%]"
            />
          </HeroParallax>
        </div>

        {/* ===== Khối nâu cắt chéo + tam giác góc dưới phải (desktop), mỗi cạnh có dải trắng xé lót bên dưới */}
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-white lg:block" style={{ clipPath: clipLeftWhite }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-wood-700 lg:block" style={{ clipPath: clipLeftBrown }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-white lg:block" style={{ clipPath: clipCornerWhite }} />
        <div aria-hidden className="pointer-events-none absolute inset-0 hidden bg-wood-700 lg:block" style={{ clipPath: clipCornerBrown }} />

        {/* ===== Đường kẻ góc trên trái và góc dưới phải (desktop) */}
        <span
          aria-hidden
          className={`${cornerLine} left-4 top-[92px] h-[34%] w-[clamp(140px,22%,360px)] border-l-2 border-t-2 xl:left-5 xl:top-[96px]`}
        />
        <span
          aria-hidden
          className={`${cornerLine} bottom-4 right-4 h-[34%] w-[clamp(120px,17%,300px)] border-b-2 border-r-2 xl:bottom-5 xl:right-5`}
        />

        {/* ===== Nội dung chữ */}
        <div
          className={`relative z-10 order-1 flex shrink-0 flex-col px-4 pb-10 pt-6 sm:px-6 sm:pt-8 lg:grid lg:h-full lg:grid-rows-[1fr_auto_1fr] lg:py-[clamp(28px,5svh,56px)] lg:pt-[calc(76px+clamp(28px,5svh,56px))] ${EDGE}`}
        >
          {/* Desktop: hàng giữa của lưới 1fr | auto | 1fr → cụm chữ nằm đúng giữa chiều dọc Hero */}
          <div className="lg:row-start-2">
            <h1
              id="hero-title"
              className="animate-hero-in text-[44px] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] min-[400px]:text-[48px] sm:text-[68px] lg:text-[clamp(48px,min(5vw,10svh),84px)]"
            >
              <span className="block whitespace-nowrap">
                {/* Hiệu ứng gấp giấy (React Bits FoldText): cỡ/độ đậm/giãn chữ giữ theo class của h1 */}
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

            {/* Dòng ưu đãi (giống "Sale up to 45% off" của mẫu). Số % vàng chỉ ở cỡ chữ lớn (bảng 9.1) */}
            <p
              className="animate-hero-in mt-2 text-[22px] font-bold uppercase leading-tight sm:text-[28px] lg:mt-3 lg:text-[clamp(24px,2.2vw,36px)]"
              style={{ animationDelay: "60ms" }}
            >
              {tetPromo.enabled ? (
                <>
                  Giảm đến <span className="text-promo-yellow">{maxPercent}%</span> dịp&nbsp;Tết
                </>
              ) : (
                tetPromo.installment.replace(/ /g, "\u00a0")
              )}
            </p>

            <p
              className="animate-hero-in mt-3 max-w-md text-base text-white/90 sm:text-lg lg:mt-4 lg:max-w-[400px] lg:text-base xl:text-[17px]"
              style={{ animationDelay: "120ms" }}
            >
              {noOrphan(
                "Giường, tủ quần áo, bàn ghế gỗ cho gia đình An Giang. Miễn phí giao và lắp tận nhà, bảo hành đến 5 năm.",
              )}
            </p>
          </div>

          <div className="animate-hero-in mt-5 lg:row-start-3 lg:mt-0 lg:self-end lg:pt-6" style={{ animationDelay: "180ms" }}>
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <ButtonLink href="/san-pham" variant="light" size="lg" className="max-sm:px-4 lg:min-h-11 lg:px-5 lg:text-[15px]">
                Xem sản phẩm <ArrowRightIcon className="size-5" />
              </ButtonLink>
              <ButtonLink
                href="/dong-do-theo-yeu-cau"
                variant="ghost-light"
                size="lg"
                className="max-sm:hidden lg:min-h-11 lg:px-5 lg:text-[15px] lg:max-xl:hidden"
              >
                Đặt đóng theo yêu cầu
              </ButtonLink>
            </div>
            {/* SĐT ở đáy (thay cho dòng website của mẫu) */}
            <a
              href={site.phone.tel}
              className="press mt-3 hidden min-h-11 items-center gap-2 font-semibold underline decoration-white/50 underline-offset-4 hover:decoration-white lg:inline-flex"
            >
              <PhoneIcon className="size-4" /> {site.phone.display}
            </a>
          </div>
        </div>

        {/* ===== Nút liên hệ trên tam giác góc dưới phải (desktop) */}
        <ul
          className={`absolute bottom-[clamp(28px,5svh,56px)] right-0 z-10 hidden gap-2 lg:flex ${EDGE} lg:pl-0 2xl:pl-0`}
        >
          <li>
            <a
              href={site.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook Đồ Gỗ Trường Phát"
              className={socialBtn}
            >
              <FacebookIcon className="size-5" />
            </a>
          </li>
          <li>
            <a href={site.zalo} target="_blank" rel="noopener noreferrer" aria-label="Chat Zalo" className={socialBtn}>
              <ZaloIcon className="size-5" />
            </a>
          </li>
          <li>
            <a href={site.phone.tel} aria-label={`Gọi ${site.phone.display}`} className={socialBtn}>
              <PhoneIcon className="size-5" />
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}
