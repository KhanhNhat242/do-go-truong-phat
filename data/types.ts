// Kiểu dữ liệu dùng chung — REQUIREMENTS mục 5.2

export type CategorySlug =
  | "giuong-ngu"
  | "combo-phong-ngu"
  | "tu-quan-ao"
  | "phong-khach"
  | "phong-an";

export type Category = {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  /** 1 ảnh, hoặc 2 ảnh ghép (combo) */
  images: ImageAsset[];
};

export type ImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Availability = "co-san" | "dat-theo-yeu-cau" | "ca-hai";

export type Product = {
  slug: string;
  name: string;
  category: CategorySlug;
  images: ImageAsset[];
  /** BẮT BUỘC hiển thị (FR-05). null = [CHỜ XÁC NHẬN] */
  dimensions: string[] | null;
  /** BẮT BUỘC hiển thị (FR-05). null = [CHỜ XÁC NHẬN] */
  material: string | null;
  /** BẮT BUỘC hiển thị (FR-05). Tối đa "5 năm" (REQUIREMENTS mục 7) */
  warranty: string | null;
  colors?: string[];
  /** VND. null → "Liên hệ báo giá" (RULES R2.3) */
  price: number | null;
  availability: Availability;
  wholesale?: boolean;
  installment?: boolean;
  featured?: boolean;
  description: string;
};

export type Store = {
  id: "long-xuyen" | "chau-doc";
  name: string;
  city: string;
  /** null = [CHỜ XÁC NHẬN] Q4 */
  address: string | null;
  /** null = [CHỜ XÁC NHẬN] Q4 */
  hours: string | null;
  /** Link "Chỉ đường" */
  directionsUrl: string;
  /** Link nhúng bản đồ */
  embedUrl: string;
  /** true khi link Maps đã được sale xác nhận */
  mapConfirmed: boolean;
};

export type GalleryItem = ImageAsset & { caption: string };
