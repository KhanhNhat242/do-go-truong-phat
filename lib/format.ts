const vnd = new Intl.NumberFormat("vi-VN");

/** 20000000 → "20.000.000đ" (RULES R4.4) */
export const formatVND = (n: number) => `${vnd.format(n)}đ`;

/** Chuỗi bất kỳ → số (bỏ dấu chấm, khoảng trắng...) */
export const parseNumber = (s: string) => Number(s.replace(/\D/g, "")) || 0;

/** "0931268543" / "093 126 85 43" → hợp lệ nếu đủ 10 số, bắt đầu bằng 0 (RULES R8.1) */
export const isVietnamPhone = (s: string) => /^0\d{9}$/.test(s.replace(/[\s.-]/g, ""));
