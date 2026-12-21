"use client";

import { useId, useState } from "react";
import { estimateDiscount } from "@/lib/promo";
import { formatVND, parseNumber } from "@/lib/format";
import { noOrphan } from "@/lib/text";
import { CheckIcon } from "@/components/ui/Icons";

const QUICK = [15_000_000, 25_000_000, 35_000_000];

/** Ước tính giảm giá KM Tết — giá tham khảo (REQUIREMENTS 8.2) */
export function PromoCalculator() {
  const id = useId();
  const [total, setTotal] = useState(25_000_000);
  const { percent, discount, payable } = estimateDiscount(total);

  return (
    <div className="rounded-[16px] bg-white p-5 text-foreground sm:p-7">
      <label htmlFor={id} className="text-base font-bold text-wood-900">
        Ước tính số tiền được giảm
      </label>
      <div className="mt-3 flex items-center rounded-[12px] border-2 border-wood-500 bg-cream-100 pr-4 transition-colors focus-within:border-wood-900 focus-within:bg-white focus-within:ring-4 focus-within:ring-wood-300/50">
        <input
          id={id}
          inputMode="numeric"
          autoComplete="off"
          value={total ? new Intl.NumberFormat("vi-VN").format(total) : ""}
          onChange={(e) => setTotal(Math.min(parseNumber(e.target.value), 9_999_999_999))}
          placeholder="Nhập tổng hoá đơn dự kiến"
          className="min-h-13 w-full bg-transparent px-4 text-lg font-bold tabular-nums text-wood-900 focus-visible:outline-none placeholder:text-base placeholder:font-normal placeholder:text-muted"
        />
        <span className="font-semibold text-muted">đ</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Chọn nhanh tổng hoá đơn">
        {QUICK.map((v) => {
          const on = total === v;
          return (
            <button
              key={v}
              type="button"
              aria-pressed={on}
              onClick={() => setTotal(v)}
              className={`press inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border px-4 text-[15px] font-semibold ${
                on ? "border-wood-900 bg-wood-900 text-white" : "border-wood-500 text-wood-900 hover:border-wood-900 hover:bg-cream-100"
              }`}
            >
              {on && <CheckIcon className="chip-check size-4" />}
              {v / 1_000_000} triệu
            </button>
          );
        })}
      </div>

      <dl aria-live="polite" className="mt-5 space-y-2.5 border-t border-dashed border-wood-300 pt-5 text-base">
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Mức giảm</dt>
          <dd className={`rounded-full px-3 py-0.5 font-bold ${percent ? "bg-promo-red text-white" : "bg-cream-200 text-wood-900"}`}>
            <span key={percent} className="value-pop">{percent ? `Giảm ${percent}%` : "Chưa đạt mức giảm"}</span>
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="text-muted">Số tiền giảm</dt>
          <dd className="font-bold tabular-nums text-promo-red">
            <span key={discount} className="value-pop">−{formatVND(discount)}</span>
          </dd>
        </div>
        <div className="flex items-center justify-between gap-4">
          <dt className="font-semibold text-wood-900">{noOrphan("Còn lại (tham khảo)")}</dt>
          <dd className="text-xl font-extrabold tabular-nums text-wood-900">
            <span key={payable} className="value-pop">{formatVND(payable)}</span>
          </dd>
        </div>
      </dl>
      <p className="mt-4 text-[14px] leading-relaxed text-muted">
        {noOrphan("Giá tham khảo, liên hệ để có báo giá chính xác. Mức giảm không cộng dồn.")}
      </p>
    </div>
  );
}
