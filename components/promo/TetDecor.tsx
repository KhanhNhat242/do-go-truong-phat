// Hoạ tiết Tết cho banner /khuyen-mai (PromoHero, FR-02). Vẽ bằng SVG thuần theo ảnh mẫu Tết chủ dự án gửi 23/12/2026:
// pháo hoa nét mảnh, đồng xu vàng lỗ vuông, nén vàng, bao lì xì bay, kim tuyến vàng, sao lấp lánh, đèn lồng,
// mây đỏ nhiều lớp ở đáy. Chỉ dùng token màu (promo-red, promo-red-dark, promo-yellow, cream, white) — R5.1.
// Toàn bộ là trang trí: aria-hidden, không bắt sự kiện. Ngoại lệ 9.5 / RULES R5.13 theo yêu cầu trực tiếp.
// Không vẽ linh vật rồng của mẫu (nhân vật minh hoạ, không vẽ được đạt chất lượng bằng SVG tay).
import type { CSSProperties } from "react";

type Pos = { className: string; style?: CSSProperties };

/* ===== Pháo hoa: các tia toả tròn dài ngắn xen kẽ + chấm ở đầu tia */
function Firework({ className, style, rays = 28, tone = "fill-promo-red stroke-promo-red" }: Pos & { rays?: number; tone?: string }) {
  const lines = Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * Math.PI * 2;
    const long = i % 2 === 0;
    const r0 = long ? 14 : 20;
    const r1 = long ? 47 : 36;
    return {
      x1: 50 + r0 * Math.cos(a),
      y1: 50 + r0 * Math.sin(a),
      x2: 50 + r1 * Math.cos(a),
      y2: 50 + r1 * Math.sin(a),
      long,
    };
  });
  return (
    <svg viewBox="0 0 100 100" className={`${tone} ${className}`} style={style}>
      {lines.map((l, i) => (
        <g key={i}>
          <line x1={l.x1.toFixed(2)} y1={l.y1.toFixed(2)} x2={l.x2.toFixed(2)} y2={l.y2.toFixed(2)} strokeWidth={l.long ? 1.4 : 1} strokeLinecap="round" />
          {l.long && <circle cx={l.x2.toFixed(2)} cy={l.y2.toFixed(2)} r="1.3" stroke="none" />}
        </g>
      ))}
    </svg>
  );
}

/* ===== Đồng xu vàng lỗ vuông */
function Coin({ className, style }: Pos) {
  return (
    <span className={`tet-float block ${className}`} style={style}>
      <svg viewBox="0 0 40 40" className="size-full drop-shadow-[0_3px_3px_rgb(0_0_0/0.18)]">
        <circle cx="20" cy="20" r="19" className="fill-promo-yellow" />
        <circle cx="20" cy="20" r="14.5" className="fill-none stroke-white/55" strokeWidth="1.6" />
        <rect x="15.5" y="15.5" width="9" height="9" rx="1" className="fill-cream-100 stroke-promo-red-dark/40" strokeWidth="1.2" />
        <path d="M9 13a13 13 0 0 1 8-6" className="fill-none stroke-white/80" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* ===== Nén vàng (thỏi vàng hình thuyền, mái tròn ở giữa) */
function Ingot({ className, style }: Pos) {
  return (
    <span className={`tet-float block ${className}`} style={style}>
      <svg viewBox="0 0 80 52" className="size-full drop-shadow-[0_4px_4px_rgb(0_0_0/0.18)]">
        <path d="M2 20c10 4 66 4 76 0-3 18-15 30-38 30S5 38 2 20Z" className="fill-promo-yellow" />
        <ellipse cx="40" cy="20" rx="22" ry="17" className="fill-promo-yellow" />
        <path d="M2 20c10 4 66 4 76 0" className="fill-none stroke-white/60" strokeWidth="2" />
        <path d="M27 12a15 12 0 0 1 12-7" className="fill-none stroke-white/85" strokeWidth="3" strokeLinecap="round" />
        <path d="M12 34c8 8 22 11 34 10" className="fill-none stroke-white/35" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* ===== Bao lì xì bay nhỏ (nắp gập chéo) */
function FlyingEnvelope({ className, style }: Pos) {
  return (
    <span className={`tet-float block ${className}`} style={style}>
      <svg viewBox="0 0 70 46" className="size-full drop-shadow-[0_6px_6px_rgb(0_0_0/0.2)]">
        <rect x="1" y="1" width="68" height="44" rx="4" className="fill-promo-red" />
        <path d="M1 5c0-2 2-4 4-4h60c2 0 4 2 4 4L35 26Z" className="fill-promo-red-dark" />
        <circle cx="35" cy="24" r="5" className="fill-promo-yellow" />
      </svg>
    </span>
  );
}

/* ===== Kim tuyến vàng: dải mảnh cong */
function Confetti({ className, style }: Pos) {
  return (
    <svg viewBox="0 0 12 28" className={`fill-promo-yellow ${className}`} style={style}>
      <path d="M2 2c5 1 9 4 8 9-1 4-6 6-5 11 0 2 1 3 3 4l-2 1c-3-2-4-4-3-7 1-4 6-6 6-10 0-3-3-5-7-6Z" />
    </svg>
  );
}

/* ===== Sao lấp lánh 4 cánh */
function Sparkle({ className, style }: Pos) {
  return (
    <svg viewBox="0 0 20 20" className={`tet-twinkle fill-promo-yellow ${className}`} style={style}>
      <path d="M10 0c.8 5 4.2 9.2 10 10-5.8.8-9.2 5-10 10-.8-5-4.2-9.2-10-10 5.8-.8 9.2-5 10-10Z" />
    </svg>
  );
}

/* ===== Đèn lồng đỏ có dây treo và tua vàng */
function Lantern({ className, style }: Pos) {
  return (
    <span className={`tet-float block ${className}`} style={{ ["--tet-rot" as string]: "-4deg", ...style }}>
      <svg viewBox="0 0 44 92" className="size-full drop-shadow-[0_6px_6px_rgb(0_0_0/0.2)]">
        <line x1="22" y1="0" x2="22" y2="14" className="stroke-wood-900/70" strokeWidth="1.5" />
        <rect x="14" y="12" width="16" height="6" rx="1.5" className="fill-promo-yellow" />
        <ellipse cx="22" cy="40" rx="20" ry="23" className="fill-promo-red" />
        <path d="M22 17c-7 6-9 15-9 23s2 17 9 23M22 17c7 6 9 15 9 23s-2 17-9 23" className="fill-none stroke-promo-red-dark" strokeWidth="1.6" />
        <ellipse cx="22" cy="40" rx="20" ry="23" className="fill-none stroke-promo-red-dark/60" strokeWidth="1" />
        <rect x="14" y="61" width="16" height="6" rx="1.5" className="fill-promo-yellow" />
        <path d="M17 67v18M20 67v22M22 67v24M24 67v22M27 67v18" className="stroke-promo-yellow" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    </span>
  );
}

/* ===== Mây đỏ ở đáy: 3 lớp (đỏ đậm sau cùng, đỏ nhạt mờ làm viền sáng, đỏ phía trước) ghép từ các vòm tròn */
type Bump = [cx: number, cy: number, r: number];
const CLOUD_BACK: Bump[] = [
  [40, 110, 110], [210, 150, 80], [330, 160, 60], [470, 150, 70], [620, 165, 60], [760, 150, 75], [900, 160, 65], [1050, 130, 90], [1170, 110, 100],
];
const CLOUD_MID: Bump[] = [
  [70, 150, 95], [240, 175, 70], [380, 180, 55], [520, 178, 62], [660, 182, 55], [800, 175, 66], [940, 180, 58], [1080, 160, 78], [1190, 150, 80],
];
const CLOUD_FRONT: Bump[] = [
  [30, 180, 90], [180, 200, 72], [320, 205, 55], [460, 204, 60], [600, 208, 52], [740, 202, 62], [880, 206, 55], [1020, 192, 72], [1160, 180, 86],
];

function CloudLayer({ bumps, className }: { bumps: Bump[]; className: string }) {
  return (
    <g className={className}>
      {bumps.map(([cx, cy, r]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} />
      ))}
      <rect x="0" y="200" width="1200" height="40" />
    </g>
  );
}

export function TetClouds({ className }: { className: string }) {
  return (
    <svg aria-hidden viewBox="0 0 1200 240" preserveAspectRatio="none" className={className}>
      <CloudLayer bumps={CLOUD_BACK} className="fill-promo-red-dark" />
      <CloudLayer bumps={CLOUD_MID} className="fill-promo-red opacity-60" />
      <CloudLayer bumps={CLOUD_FRONT} className="fill-promo-red" />
    </svg>
  );
}

/** Lớp hoạ tiết phủ banner. Vị trí theo % để bám theo bố cục mẫu; mobile chỉ giữ ít món ở các góc để không đè chữ */
export function TetDecor() {
  const d = (ms: number): CSSProperties => ({ animationDelay: `${ms}ms` });
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      {/* Pháo hoa: lớn góc trên trái, vừa dưới-trái tiêu đề, nhỏ góc trên phải */}
      <Firework className="absolute top-[4%] left-[2%] size-[92px] opacity-60 sm:size-[120px] lg:top-[5%] lg:left-[8%] lg:size-[160px]" />
      <Firework className="absolute top-[47%] left-[27%] hidden size-[120px] opacity-75 lg:block" rays={24} />
      <Firework className="absolute top-[3%] right-[3%] size-[70px] opacity-50 lg:top-[6%] lg:right-[30%] lg:size-[84px]" rays={20} />

      {/* Bao lì xì bay hai bên tiêu đề và trên cao */}
      <FlyingEnvelope className="absolute top-[20%] left-[24%] hidden h-[46px] w-[70px] lg:block" style={{ ["--tet-rot" as string]: "18deg", ...d(0) }} />
      <FlyingEnvelope className="absolute top-[26%] right-[24%] hidden h-[50px] w-[76px] lg:block" style={{ ["--tet-rot" as string]: "-14deg", ...d(900) }} />
      <FlyingEnvelope className="absolute top-[4%] left-[55%] hidden h-[30px] w-[46px] opacity-90 lg:block" style={{ ["--tet-rot" as string]: "-24deg", ...d(1600) }} />

      {/* Đồng xu */}
      <Coin className="absolute top-[3%] right-[22%] size-[40px] lg:top-[4%] lg:right-[27%] lg:size-[52px]" style={d(300)} />
      <Coin className="absolute top-[40%] left-[29%] hidden size-[30px] lg:block" style={d(1200)} />
      <Coin className="absolute top-[70%] right-[34%] hidden size-[28px] lg:block" style={d(2100)} />
      <Coin className="absolute top-[22%] left-[4%] size-[26px] lg:hidden" style={d(600)} />

      {/* Nén vàng: giữa-dưới và mép trái */}
      <Ingot className="absolute bottom-[19%] left-[44%] hidden h-[50px] w-[78px] lg:block" style={{ ["--tet-rot" as string]: "-8deg", ...d(500) }} />
      <Ingot className="absolute top-[52%] -left-[26px] hidden h-[62px] w-[96px] lg:block" style={{ ["--tet-rot" as string]: "10deg", ...d(1400) }} />

      {/* Kim tuyến vàng rải quanh tiêu đề */}
      <Confetti className="absolute top-[6%] left-[38%] h-[22px] w-[10px] rotate-[30deg] opacity-80" />
      <Confetti className="absolute top-[31%] left-[35%] hidden h-[18px] w-[8px] -rotate-[40deg] opacity-75 lg:block" />
      <Confetti className="absolute top-[9%] left-[60%] hidden h-[20px] w-[9px] rotate-[70deg] opacity-80 lg:block" />
      <Confetti className="absolute top-[46%] right-[37%] hidden h-[22px] w-[10px] rotate-[15deg] opacity-80 lg:block" />
      <Confetti className="absolute top-[56%] right-[30%] hidden h-[16px] w-[7px] -rotate-[60deg] opacity-70 lg:block" />
      <Confetti className="absolute top-[64%] left-[40%] hidden h-[20px] w-[9px] rotate-[110deg] opacity-80 lg:block" />
      <Confetti className="absolute top-[14%] right-[8%] h-[20px] w-[9px] -rotate-[20deg] opacity-80" />
      <Confetti className="absolute top-[36%] right-[4%] h-[16px] w-[7px] rotate-[50deg] opacity-70 lg:hidden" />

      {/* Sao lấp lánh */}
      <Sparkle className="absolute top-[36%] left-[31%] hidden size-[16px] lg:block" style={d(0)} />
      <Sparkle className="absolute top-[24%] right-[29%] hidden size-[14px] lg:block" style={d(700)} />
      <Sparkle className="absolute top-[42%] left-[19%] hidden size-[12px] lg:block" style={d(1400)} />
      <Sparkle className="absolute top-[60%] right-[32%] hidden size-[14px] lg:block" style={d(2100)} />
      <Sparkle className="absolute top-[30%] left-[6%] size-[12px] lg:hidden" style={d(400)} />
      <Sparkle className="absolute top-[26%] right-[6%] size-[12px] lg:hidden" style={d(1200)} />

      {/* Đèn lồng cạnh bao lì xì lớn */}
      <Lantern className="absolute bottom-[4%] left-[calc(clamp(36px,6vw,150px)+clamp(150px,13vw,230px)+6px)] z-10 hidden h-[86px] w-[42px] lg:block" style={d(800)} />
    </div>
  );
}
