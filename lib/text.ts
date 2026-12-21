// Chống "mồ côi chữ": nối 2 chữ cuối bằng khoảng trắng không ngắt dòng,
// để dòng cuối luôn có ít nhất 2 chữ trên mọi màn hình (kết hợp text-wrap trong globals.css).
const NBSP = "\u00A0";

export function noOrphan(text: string): string {
  const trimmed = text.trim();
  const i = trimmed.lastIndexOf(" ");
  if (i <= 0) return trimmed;
  return trimmed.slice(0, i) + NBSP + trimmed.slice(i + 1);
}
