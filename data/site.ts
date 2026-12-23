// Nguồn dữ liệu DUY NHẤT về doanh nghiệp (RULES R3.1).
// Số liệu USP/khuyến mãi phải giữ đúng nguyên văn phiếu (RULES R2.2, REQUIREMENTS mục 7).
import type { GalleryItem, Store } from "./types";

const PHONE_RAW = "0931268543";

export const site = {
  name: "Đồ Gỗ Trường Phát",
  shortName: "Trường Phát",
  tagline: "Nội thất gỗ cho gia đình An Giang",
  region: "An Giang",
  phone: {
    display: "093 126 85 43",
    raw: PHONE_RAW,
    tel: `tel:${PHONE_RAW}`,
  },
  zalo: `https://zalo.me/${PHONE_RAW}`,
  facebook: "https://www.facebook.com/dogotruongphat",
  // TODO(sale): Q10 — tên người liên hệ
  contactPerson: null as string | null,
} as const;

/** REQUIREMENTS mục 7 — giữ đúng nguyên văn */
export const stats = {
  storeCount: 2,
  followers: "19K",
  recommendPercent: "92%",
  reviewCount: 28,
  warranty: "Bảo hành đến 5 năm",
} as const;

/** REQUIREMENTS mục 8.2 — bậc giảm KM Tết, không cộng dồn. Tính tại lib/promo.ts */
export const tetPromo = {
  /**
   * Bật/tắt toàn bộ phần KM Tết (khối đỏ trang chủ, bậc giảm 3%/5%, chấm đỏ trên menu).
   * Tắt → site chỉ còn "Trả góp 0%" và "Miễn phí vận chuyển và lắp đặt" (USP thường, mục 7).
   * TODO(sale): Q6 — khi biết ngày kết thúc chương trình thì đổi cờ này thành false sau Tết.
   */
  enabled: true as boolean,
  title: "Khuyến mãi Tết",
  tiers: [
    { over: 20_000_000, percent: 3, label: "Hoá đơn trên 20 triệu" },
    { over: 30_000_000, percent: 5, label: "Hoá đơn trên 30 triệu" },
  ],
  // TODO(sale): Q6 — thời gian áp dụng KM Tết. Không tự đặt ngày kết thúc / đếm ngược.
  period: null as string | null,
  installment: "Trả góp 0%",
  // TODO(sale): Q7 — điều kiện trả góp (kỳ hạn, đối tác, hồ sơ)
  installmentTerms: null as string | null,
  freeShipping: "Miễn phí vận chuyển và lắp đặt",
  // TODO(sale): Q8 — phạm vi khu vực miễn phí giao & lắp
  freeShippingArea: null as string | null,
} as const;

/** Mặc định hiển thị khi chưa có dữ liệu (RULES R2.3) */
export const PENDING = {
  price: "Liên hệ báo giá",
  info: "Đang cập nhật",
  spec: "Liên hệ để được tư vấn",
} as const;

// Địa chỉ + giờ mở cửa 2 cửa hàng: chủ dự án cung cấp 23/12/2026 (ảnh chụp Google Maps) — trả lời Q4.
// "Chỉ đường" và bản đồ nhúng tìm theo địa chỉ. Link Maps trên phiếu (https://maps.app.goo.gl/Zhoye9xpN9XW41M77)
// chưa rõ là cửa hàng nào nên không dùng nữa.
const searchUrl = (q: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
const embedUrl = (q: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(q)}&z=16&output=embed`;

const LX_ADDRESS = "19/6A Trần Hưng Đạo, Long Xuyên, An Giang";
const CD_ADDRESS = "299 Hoàng Diệu, khóm Châu Long 3, Châu Đốc, An Giang";

export const stores: Store[] = [
  {
    id: "long-xuyen",
    name: "Cửa hàng Long Xuyên",
    city: "Long Xuyên, An Giang",
    address: LX_ADDRESS,
    // Google Maps: 07:30–21:00 cả 7 ngày trong tuần
    hours: "07:30 – 21:00, tất cả các ngày trong tuần",
    directionsUrl: searchUrl(`Đồ Gỗ Trường Phát, ${LX_ADDRESS}`),
    embedUrl: embedUrl(`Đồ Gỗ Trường Phát, ${LX_ADDRESS}`),
    mapConfirmed: true,
  },
  {
    id: "chau-doc",
    name: "Cửa hàng Châu Đốc",
    city: "Châu Đốc, An Giang",
    address: CD_ADDRESS,
    // Google Maps: 08:00–20:00 cả 7 ngày trong tuần
    hours: "08:00 – 20:00, tất cả các ngày trong tuần",
    directionsUrl: searchUrl(`Đồ Gỗ Trường Phát, ${CD_ADDRESS}`),
    embedUrl: embedUrl(`Đồ Gỗ Trường Phát, ${CD_ADDRESS}`),
    mapConfirmed: true,
  },
];

/** Nhãn trang /khuyen-mai đổi theo cờ tetPromo.enabled */
export const promoNavLabel = tetPromo.enabled ? "Khuyến mãi Tết" : "Trả góp & mua sỉ";

export const nav = [
  { href: "/san-pham", label: "Sản phẩm" },
  { href: "/dong-do-theo-yeu-cau", label: "Đóng theo yêu cầu" },
  { href: "/khuyen-mai", label: promoNavLabel },
  { href: "/cua-hang", label: "Cửa hàng" },
] as const;

/** Ảnh giao hàng thực tế — FR-03 (ảnh thật từ folder Drive) */
export const deliveryGallery: GalleryItem[] = [
  { src: "/images/delivery/xe-giao-hang-truoc-cua-hang.webp", width: 1280, height: 960, alt: "Xe tải nhỏ chở đồ gỗ đậu trước cửa hàng Trường Phát", caption: "Xe cửa hàng chất hàng đi giao" },
  { src: "/images/delivery/giuong-go-lap-tai-nha-khach.webp", width: 1280, height: 912, alt: "Giường gỗ đã lắp đặt tại nhà khách", caption: "Giường gỗ lắp tại nhà khách" },
  { src: "/images/delivery/ban-an-mat-kinh-tai-nha-khach.webp", width: 1030, height: 1600, alt: "Bộ bàn ăn gỗ mặt kính đặt tại nhà khách", caption: "Bộ bàn ăn mặt kính tại nhà khách" },
  { src: "/images/delivery/chuan-bi-hang-di-giao.webp", width: 1280, height: 960, alt: "Hàng gỗ được xếp lên thùng xe trước cửa hàng", caption: "Chuẩn bị hàng trước khi giao" },
  { src: "/images/delivery/xe-tai-nho-giao-hang.webp", width: 1200, height: 1600, alt: "Nhân viên giao hàng bên xe tải nhỏ chở bàn ghế gỗ", caption: "Giao hàng tận nơi bằng xe tải" },
  { src: "/images/delivery/giuong-go-lap-hoan-thien.webp", width: 1280, height: 960, alt: "Giường gỗ sau khi lắp đặt hoàn thiện", caption: "Lắp đặt hoàn thiện tại nhà" },
  { src: "/images/delivery/giao-ban-tho-bang-xe-may.webp", width: 964, height: 1280, alt: "Giao bàn thờ gỗ bằng xe máy", caption: "Giao bàn thờ bằng xe máy" },
  { src: "/images/delivery/boc-hang-len-xe.webp", width: 1276, height: 956, alt: "Hai nhân viên bốc hàng gỗ lên xe tải", caption: "Bốc hàng lên xe đi giao" },
  { src: "/images/delivery/ban-hoc-go-giao-tan-noi.webp", width: 1203, height: 973, alt: "Bàn học gỗ còn màng bọc vừa được giao", caption: "Bàn học gỗ vừa giao tới nơi" },
  { src: "/images/delivery/xe-giao-hang-tren-duong.webp", width: 1200, height: 1600, alt: "Xe tải nhỏ chở hàng gỗ đi giao", caption: "Trên đường giao hàng" },
  { src: "/images/delivery/hang-xuat-tu-cua-hang.webp", width: 1280, height: 960, alt: "Xe tải chở tủ gỗ trước cửa hàng Trường Phát", caption: "Hàng xuất từ cửa hàng" },
  { src: "/images/delivery/giuong-go-trong-phong-ngu-khach.webp", width: 1200, height: 1600, alt: "Giường gỗ đặt trong phòng ngủ của khách", caption: "Giường gỗ trong phòng ngủ khách" },
];

/**
 * Thứ tự ảnh cho cụm ảnh scrapbook ở trang chủ (components/gallery/CollageGallery.tsx), theo thứ tự ô SLOTS;
 * ô dọc nhận ảnh dọc, ô ngang nhận ảnh ngang; ảnh cuối chỉ hiện ở lưới mobile và lightbox. Chỉ đổi thứ tự, không thêm ảnh.
 */
export const deliveryCollage: GalleryItem[] = [8, 2, 11, 3, 1, 7, 4, 0, 6, 10, 9, 5].map((i) => deliveryGallery[i]);

/** Mẫu đã đóng / bán lẻ ngoài 5 danh mục — dùng cho trang Đóng theo yêu cầu */
export const customGallery: GalleryItem[] = [
  { src: "/images/custom/ban-hoc-kem-ke-sach.webp", width: 960, height: 1280, alt: "Bàn học gỗ kèm kệ sách", caption: "Bàn học kèm kệ sách" },
  { src: "/images/custom/ban-lam-viec-nhieu-mau.webp", width: 1600, height: 1600, alt: "Nhiều mẫu bàn làm việc bằng gỗ", caption: "Bàn làm việc nhiều mẫu" },
  { src: "/images/custom/giuong-tang-cho-be.webp", width: 1600, height: 1600, alt: "Các mẫu giường tầng bằng gỗ", caption: "Giường tầng cho bé" },
  { src: "/images/custom/ban-trang-diem-nhieu-kieu-guong.webp", width: 1600, height: 1600, alt: "Bàn trang điểm gỗ với nhiều kiểu gương", caption: "Bàn trang điểm nhiều kiểu gương" },
  { src: "/images/custom/ban-hoc-co-gia-sach.webp", width: 1200, height: 1600, alt: "Bàn học gỗ có giá sách phía trên", caption: "Bàn học có giá sách" },
  { src: "/images/custom/tu-ke-tivi-go-cham.webp", width: 1600, height: 1600, alt: "Tủ kệ tivi gỗ chạm", caption: "Tủ kệ tivi gỗ chạm" },
  { src: "/images/custom/ke-go-nhieu-tang.webp", width: 960, height: 1280, alt: "Kệ gỗ nhiều tầng", caption: "Kệ gỗ nhiều tầng" },
  { src: "/images/custom/tu-go-cua-la-sach.webp", width: 1600, height: 1600, alt: "Tủ gỗ cửa lá sách", caption: "Tủ gỗ cửa lá sách" },
];

export const banners = {
  showroom: { src: "/images/banners/showroom.webp", width: 2000, height: 1500, alt: "Không gian trưng bày bàn ghế gỗ của Trường Phát" },
  storefront: { src: "/images/banners/mat-tien-cua-hang.webp", width: 1280, height: 960, alt: "Mặt tiền cửa hàng Đồ Gỗ Trường Phát" },
  workshop: { src: "/images/banners/trung-bay-do-tho.webp", width: 2000, height: 1500, alt: "Khu trưng bày đồ gỗ chạm khắc" },
  /** Ảnh nền khối KM Tết (chủ dự án cung cấp 23/12/2026; gốc: public/images/library/nen-khuyen-mai-tet.png). Ảnh trang trí */
  tetBackground: { src: "/images/banners/nen-khuyen-mai-tet.webp", width: 2000, height: 750, alt: "" },
} as const;

/**
 * Ảnh Hero: ảnh lớn bên phải (chủ dự án cung cấp 21/12/2026; gốc: public/images/library/hero-phong-khach-sofa-go.png).
 * TODO(sale): ảnh có biển SĐT "0327.686.613" trên bàn, khác SĐT trên phiếu (093 126 85 43) — cần xác nhận
 * đây là ảnh thật của cửa hàng và SĐT nào đúng, hoặc xin ảnh không có biển SĐT.
 */
export const hero = {
  main: {
    src: "/images/hero/phong-khach-sofa-go.webp",
    width: 1402,
    height: 1122,
    alt: "Phòng khách bộ sofa gỗ tự nhiên bọc nệm da nâu, tường biển hiệu Đồ Gỗ Trường Phát",
  },
} as const;

export const logo = { src: "/images/logo/logo-tp.png", width: 512, height: 512 } as const;
