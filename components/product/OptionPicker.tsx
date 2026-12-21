"use client";

// FR-05 — Micro-interaction chọn kích thước / màu gỗ trên trang chi tiết.
// Chỉ hiển thị lựa chọn CÓ THẬT trong data/products.ts (RULES R2). Sản phẩm chưa có dữ liệu → không hiện.
import { useState } from "react";
import { CheckIcon } from "@/components/ui/Icons";
import { noOrphan } from "@/lib/text";

type Group = { label: string; options: string[] };

export function OptionPicker({ groups }: { groups: Group[] }) {
  const usable = groups.filter((g) => g.options.length > 0);
  const [picked, setPicked] = useState<Record<string, string>>(() =>
    Object.fromEntries(usable.map((g) => [g.label, g.options[0]])),
  );
  if (!usable.length) return null;

  const summary = usable.map((g) => picked[g.label]).filter(Boolean).join(" · ");

  return (
    <div className="mt-6 space-y-4">
      {usable.map((g) => (
        <fieldset key={g.label}>
          <legend className="text-base font-semibold text-wood-900">{g.label}</legend>
          <div className="mt-2.5 flex flex-wrap gap-2">
            {g.options.map((o) => {
              const on = picked[g.label] === o;
              return (
                <button
                  key={o}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setPicked((p) => ({ ...p, [g.label]: o }))}
                  className={`press inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-full border-2 px-4 text-[15px] font-semibold ${
                    on ? "border-wood-900 bg-wood-900 text-white" : "border-wood-500 bg-white text-wood-900 hover:border-wood-900 hover:bg-cream-100"
                  }`}
                >
                  {on && <CheckIcon className="chip-check size-4" />}
                  {o}
                </button>
              );
            })}
          </div>
        </fieldset>
      ))}
      <p aria-live="polite" className="rounded-[12px] bg-cream-100 px-4 py-3 text-[15px] text-foreground">
        <span className="font-semibold text-wood-900">Anh/chị đã chọn:</span> {summary}.{" "}
        {noOrphan("Báo lựa chọn này khi gọi hoặc nhắn Zalo để được báo giá đúng mẫu.")}
      </p>
    </div>
  );
}
