// Logic KM Tết — DUY NHẤT một chỗ (RULES R3.4, REQUIREMENTS mục 8.2).
// Bậc giảm không cộng dồn; "trên" = lớn hơn hẳn. TODO(sale): Q6 — trường hợp đúng 20/30 triệu.
import { tetPromo } from "@/data/site";

export function discountPercent(total: number): number {
  let percent = 0;
  for (const tier of tetPromo.tiers) {
    if (total > tier.over) percent = tier.percent;
  }
  return percent;
}

export function estimateDiscount(total: number) {
  const percent = discountPercent(total);
  const discount = Math.round((total * percent) / 100);
  return { percent, discount, payable: total - discount };
}
