"use client";
// Quy trình đặt đóng dạng timeline (FR-01, REQUIREMENTS 5.4).
// Desktop: thanh ngang ở giữa, các bước so le trên/dưới (vòng số một phía, chữ phía đối diện).
// Mobile: timeline dọc. Chỉ active khi rê chuột vào một bước (mobile: chạm, chạm lại để bỏ); thanh tiến trình chạy tới bước đó.
// Không rê chuột thì không bước nào active, thanh tiến trình trống.
import { useState, type CSSProperties } from "react";
import { noOrphan } from "@/lib/text";

type Step = { title: string; text: string };

export function StepTimeline({ steps }: { steps: Step[] }) {
  const [active, setActive] = useState<number | null>(null);
  const n = steps.length;
  const fill = active === null ? 0 : ((active + 0.5) / n) * 100;

  return (
    <div className="relative lg:grid lg:grid-rows-[auto_auto_auto]" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
      {/* Thanh tiến trình ngang (desktop) */}
      <div aria-hidden className="relative hidden h-2 self-center rounded-full bg-cream-200 lg:row-start-2 lg:block" style={{ gridColumn: `1 / span ${n}` }}>
        <div
          className="absolute inset-y-0 left-0 rounded-full bg-wood-700 transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
          style={{ width: `${fill}%` }}
        />
      </div>

      <ol role="list" className="flex flex-col lg:contents">
        {steps.map(({ title, text }, i) => {
          const top = i % 2 === 0; // bước lẻ: vòng số ở trên, chữ ở dưới
          const isActive = i === active;
          const reached = active !== null && i <= active;
          return (
            <li
              key={title}
              data-reveal="up"
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              onPointerLeave={(e) => e.pointerType === "mouse" && setActive(null)}
              onClick={(e) => {
                // Chuột đã xử lý bằng hover; chạm (touch) thì bật/tắt
                if ((e.nativeEvent as PointerEvent).pointerType === "mouse") return;
                setActive((cur) => (cur === i ? null : i));
              }}
              style={{ "--reveal-delay": `${i * 100}ms`, gridColumn: i + 1, gridRow: "1 / span 3" } as CSSProperties}
              className="group relative flex gap-4 pb-6 last:pb-0 lg:grid lg:grid-rows-subgrid lg:gap-0 lg:pb-0"
            >
              {/* Đoạn nối dọc tới bước kế (mobile) */}
              {i < n - 1 && (
                <span aria-hidden className="absolute top-14 bottom-0 left-[26px] w-1 rounded-full bg-cream-200 lg:hidden">
                  <span
                    className={`absolute inset-0 origin-top rounded-full bg-wood-700 transition-transform duration-500 ease-out motion-reduce:transition-none ${
                      active !== null && i < active ? "scale-y-100" : "scale-y-0"
                    }`}
                  />
                </span>
              )}

              {/* Vòng số + que nối tới thanh ngang */}
              <div
                className={`flex shrink-0 flex-col items-center lg:justify-end ${
                  top ? "lg:row-start-1 lg:flex-col" : "lg:row-start-3 lg:flex-col-reverse"
                }`}
              >
                <span
                  className={`relative z-10 grid size-14 place-items-center rounded-full border-2 text-2xl font-bold transition duration-500 motion-reduce:transition-none lg:size-16 lg:text-[28px] ${
                    reached ? "border-wood-700 bg-wood-700 text-white" : "border-wood-500 bg-white text-wood-700"
                  } ${isActive ? "scale-110 shadow-[0_6px_16px_-6px_rgb(74_46_28/0.45)]" : ""}`}
                >
                  <span className="sr-only">Bước </span>
                  {i + 1}
                </span>
                <span
                  aria-hidden
                  className={`hidden h-10 w-0.5 transition-colors duration-500 lg:block ${reached ? "bg-wood-700" : "bg-wood-300"}`}
                />
              </div>

              {/* Chấm trên thanh ngang */}
              <span
                aria-hidden
                className={`row-start-2 hidden size-4 place-self-center rounded-full border-[3px] border-white transition-colors duration-500 lg:block ${
                  reached ? "bg-wood-700" : "bg-wood-300"
                }`}
              />

              {/* Nội dung */}
              <div
                className={`flex-1 pt-2 lg:pt-0 ${top ? "lg:row-start-3 lg:self-start lg:pt-5" : "lg:row-start-1 lg:self-end lg:pb-5"}`}
              >
                <div
                  className={`rounded-[12px] border px-4 py-3 transition duration-500 motion-reduce:transition-none lg:mx-auto lg:max-w-[300px] lg:px-5 lg:py-4 ${
                    isActive ? "border-line bg-cream-100" : "border-transparent"
                  } ${isActive ? (top ? "lg:translate-y-1" : "lg:-translate-y-1") : ""}`}
                >
                  <h3
                    className={`text-xl font-bold transition-colors duration-500 ${isActive ? "text-wood-900" : "text-muted"}`}
                  >
                    {noOrphan(title)}
                  </h3>
                  <p
                    className={`mt-1.5 text-base transition-colors duration-500 ${isActive ? "text-foreground" : "text-muted"}`}
                  >
                    {noOrphan(text)}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
