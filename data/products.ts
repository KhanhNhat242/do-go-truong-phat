// Danh mục & sản phẩm — REQUIREMENTS mục 5 (RULES R3.2).
// Giá / kích thước / chất liệu / bảo hành từng sản phẩm CHƯA có trong phiếu → null.
// TODO(sale): Q5 — giá, kích thước, chất liệu, bảo hành từng sản phẩm.
// TODO(sale): Q3 — danh mục cụ thể phòng khách / phòng ăn.
import { productImageSizes } from "./product-image-sizes";
import type { Category, CategorySlug, ImageAsset, Product } from "./types";

function img(slug: string, n: number, alt: string): ImageAsset {
  const src = `/images/products/${slug}/${String(n).padStart(2, "0")}.webp`;
  const size = productImageSizes[src];
  if (!size) throw new Error(`Thiếu ảnh: ${src}`);
  return { src, alt, width: size[0], height: size[1] };
}

/** Phiếu mục 5.3: "Đồ gỗ tự nhiên giá rẻ cho phòng khách, phòng ăn" */
const GO_TU_NHIEN = "Gỗ tự nhiên";

export const categories: Category[] = [
  {
    slug: "giuong-ngu",
    name: "Giường ngủ gỗ",
    shortName: "Giường ngủ",
    description: "Giường gỗ có hộc kéo, dát nan, kiểu hiện đại cho mọi phòng ngủ.",
    images: [img("giuong-go-hoc-keo", 1, "Giường gỗ có hộc kéo")],
  },
  {
    slug: "combo-phong-ngu",
    name: "Combo phòng ngủ",
    shortName: "Combo phòng ngủ",
    description: "Giường kèm tủ quần áo 4–5 cánh, đồng bộ màu gỗ.",
    // Ảnh đầu dùng cho thẻ danh mục trang chủ: chọn giường màu sáng để không trùng ảnh giường hộc kéo
    // của "Giường ngủ gỗ" (thẻ ngay trước) và ảnh tủ 4 cánh của "Tủ quần áo gỗ" (thẻ ngay sau).
    images: [
      img("combo-giuong-mau-sang-tu-quan-ao", 1, "Giường gỗ màu sáng có hộc kéo trong combo"),
      img("combo-giuong-mau-sang-tu-quan-ao", 2, "Các mẫu tủ quần áo gỗ trong combo"),
    ],
  },
  {
    slug: "tu-quan-ao",
    name: "Tủ quần áo gỗ",
    shortName: "Tủ quần áo",
    description: "Nhiều kích thước, nhiều màu gỗ, từ 2 cánh tới cỡ lớn.",
    images: [img("tu-quan-ao-4-canh", 1, "Các mẫu tủ quần áo gỗ 4 cánh")],
  },
  {
    slug: "phong-khach",
    name: "Đồ gỗ phòng khách",
    shortName: "Phòng khách",
    description: "Salon, sofa gỗ, bàn thờ, tủ thờ gỗ tự nhiên giá tốt.",
    images: [img("sofa-go-goc-chu-l", 1, "Bộ sofa gỗ góc chữ L")],
  },
  {
    slug: "phong-an",
    name: "Đồ gỗ phòng ăn",
    shortName: "Phòng ăn",
    description: "Bộ bàn ăn gỗ tự nhiên, mặt gỗ hoặc mặt kính.",
    images: [img("ban-an-go-mat-kinh", 1, "Bộ bàn ăn gỗ mặt kính")],
  },
];

const base = {
  dimensions: null,
  warranty: null,
  price: null,
  availability: "ca-hai",
  installment: true,
  wholesale: true,
} as const;

export const products: Product[] = [
  // ===== Giường ngủ
  {
    ...base,
    slug: "giuong-go-hoc-keo",
    name: "Giường gỗ có hộc kéo",
    category: "giuong-ngu",
    material: null,
    featured: true,
    images: [img("giuong-go-hoc-keo", 1, "Giường gỗ có 2 hộc kéo phía chân giường"), img("giuong-go-hoc-keo", 2, "Giường gỗ mở hộc kéo đựng đồ")],
    description: "Giường gỗ màu nâu đỏ, dát nan gỗ, có hộc kéo dưới gầm để đựng chăn mền, đồ dùng. Gọn phòng, tiện cho gia đình.",
  },
  {
    ...base,
    slug: "giuong-hien-dai-dau-soc-trang",
    name: "Giường hiện đại đầu sọc trắng",
    category: "giuong-ngu",
    material: null,
    featured: true,
    images: [img("giuong-hien-dai-dau-soc-trang", 1, "Giường kiểu hiện đại, đầu giường phối sọc trắng")],
    description: "Kiểu dáng hiện đại, đầu giường phối sọc trắng, thân giường vân gỗ nâu trầm, hợp phòng ngủ trẻ trung.",
  },
  {
    ...base,
    slug: "giuong-go-dat-nan",
    name: "Giường gỗ dát nan",
    category: "giuong-ngu",
    material: null,
    images: [img("giuong-go-dat-nan", 1, "Giường gỗ dát nan đặt trong phòng ngủ"), img("giuong-go-dat-nan", 2, "Giường gỗ dát nan nhìn nghiêng"), img("giuong-go-dat-nan", 3, "Giường gỗ đầu giường chạm nhẹ")],
    description: "Giường gỗ dát nan thoáng, kiểu dáng đơn giản, dễ đặt trong nhiều kiểu phòng.",
  },
  {
    ...base,
    slug: "giuong-go-mau-sang-hoc-keo",
    name: "Giường gỗ màu sáng có hộc kéo",
    category: "giuong-ngu",
    material: null,
    colors: ["Màu gỗ sáng"],
    images: [img("giuong-go-mau-sang-hoc-keo", 1, "Giường gỗ màu sáng có hộc kéo")],
    description: "Tông gỗ sáng nhẹ nhàng, có hộc kéo hai bên để chứa đồ.",
  },
  {
    ...base,
    slug: "giuong-go-mau-sang",
    name: "Giường gỗ màu sáng dát nan",
    category: "giuong-ngu",
    material: null,
    colors: ["Màu gỗ sáng"],
    images: [img("giuong-go-mau-sang", 1, "Giường gỗ màu sáng dát nan"), img("giuong-go-mau-sang", 2, "Giường gỗ màu sáng đầu giường chạm hoa văn")],
    description: "Giường gỗ tông sáng, đầu giường chạm hoa văn nhẹ, dát nan thoáng.",
  },
  {
    ...base,
    slug: "giuong-bet-hien-dai",
    name: "Giường bệt kiểu hiện đại",
    category: "giuong-ngu",
    material: null,
    images: [img("giuong-bet-hien-dai", 1, "Giường bệt kiểu hiện đại")],
    description: "Giường bệt thấp kiểu hiện đại, đường nét vuông vức, hợp nhà phố.",
  },
  // ===== Combo phòng ngủ
  {
    ...base,
    slug: "combo-giuong-hoc-keo-tu-4-canh",
    name: "Combo giường hộc kéo + tủ 4 cánh",
    category: "combo-phong-ngu",
    material: null,
    featured: true,
    images: [img("combo-giuong-hoc-keo-tu-4-canh", 1, "Giường gỗ có hộc kéo trong combo"), img("combo-giuong-hoc-keo-tu-4-canh", 2, "Tủ quần áo gỗ 4 cánh trong combo")],
    description: "Combo phòng ngủ gồm giường gỗ có hộc kéo và tủ quần áo 4 cánh. Ảnh minh hoạ từng món trong combo.",
  },
  {
    ...base,
    slug: "combo-giuong-mau-sang-tu-quan-ao",
    name: "Combo giường màu sáng + tủ quần áo",
    category: "combo-phong-ngu",
    material: null,
    colors: ["Màu gỗ sáng"],
    images: [img("combo-giuong-mau-sang-tu-quan-ao", 1, "Giường gỗ màu sáng có hộc kéo trong combo"), img("combo-giuong-mau-sang-tu-quan-ao", 2, "Các mẫu tủ quần áo gỗ trong combo")],
    description: "Combo giường gỗ màu sáng kèm tủ quần áo, chọn số cánh theo phòng. Ảnh minh hoạ từng món trong combo.",
  },
  // ===== Tủ quần áo
  {
    ...base,
    slug: "tu-quan-ao-4-canh",
    name: "Tủ quần áo gỗ 4 cánh",
    category: "tu-quan-ao",
    material: null,
    featured: true,
    colors: ["Màu gỗ sáng", "Màu nâu đỏ"],
    images: [img("tu-quan-ao-4-canh", 1, "Các mẫu tủ quần áo gỗ 4 cánh nhiều màu"), img("tu-quan-ao-4-canh", 2, "Tủ quần áo gỗ 4 cánh đặt trong phòng")],
    description: "Tủ quần áo 4 cánh rộng rãi, có nhiều màu gỗ để chọn cho hợp phòng.",
  },
  {
    ...base,
    slug: "tu-quan-ao-3-canh",
    name: "Tủ quần áo gỗ 3 cánh",
    category: "tu-quan-ao",
    material: null,
    images: [img("tu-quan-ao-3-canh", 1, "Các mẫu tủ quần áo gỗ 3 cánh")],
    description: "Tủ 3 cánh vừa phòng ngủ nhỏ, bên trong chia ngăn treo và ngăn xếp đồ.",
  },
  {
    ...base,
    slug: "tu-quan-ao-2-canh",
    name: "Tủ quần áo gỗ 2 cánh",
    category: "tu-quan-ao",
    material: null,
    images: [img("tu-quan-ao-2-canh", 1, "Các mẫu tủ quần áo gỗ 2 cánh")],
    description: "Tủ 2 cánh gọn gàng, hợp phòng nhỏ hoặc phòng cho bé.",
  },
  {
    ...base,
    slug: "tu-quan-ao-co-lon",
    name: "Tủ quần áo gỗ cỡ lớn",
    category: "tu-quan-ao",
    material: null,
    images: [img("tu-quan-ao-co-lon", 1, "Các mẫu tủ quần áo gỗ cỡ lớn nhiều cánh")],
    description: "Tủ quần áo cỡ lớn nhiều cánh, cánh phẳng vân gỗ, chứa đồ cho cả gia đình.",
  },
  // ===== Phòng khách
  {
    ...base,
    slug: "bo-salon-go-tay-cham",
    name: "Bộ salon gỗ tay chạm",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    featured: true,
    images: [img("bo-salon-go-tay-cham", 1, "Bộ salon gỗ tay chạm tại phòng khách"), img("bo-salon-go-tay-cham", 2, "Bộ salon gỗ tay chạm nhìn từ bên hông"), img("bo-salon-go-tay-cham", 3, "Bộ salon gỗ tay chạm bày trong nhà")],
    description: "Bộ salon gỗ tay chạm gồm ghế dài, ghế đơn, bàn và đôn, hợp phòng khách truyền thống.",
  },
  {
    ...base,
    slug: "sofa-go-goc-chu-l",
    name: "Sofa gỗ góc chữ L",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    images: [img("sofa-go-goc-chu-l", 1, "Sofa gỗ góc chữ L kèm bàn mặt kính"), img("sofa-go-goc-chu-l", 2, "Bộ sofa gỗ kèm bàn mặt kính")],
    description: "Sofa gỗ góc chữ L kèm bàn mặt kính và đôn, gọn mà vẫn đủ chỗ ngồi.",
  },
  {
    ...base,
    slug: "sofa-go-boc-nem",
    name: "Sofa gỗ góc bọc nệm",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    images: [img("sofa-go-boc-nem", 1, "Sofa gỗ góc bọc nệm màu nâu")],
    description: "Khung gỗ kết hợp nệm ngồi êm, kiểu dáng hiện đại cho phòng khách rộng.",
  },
  {
    ...base,
    slug: "ghe-sofa-giuong-go",
    name: "Ghế sofa giường gỗ",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    images: [img("ghe-sofa-giuong-go", 1, "Ghế sofa giường gỗ"), img("ghe-sofa-giuong-go", 2, "Ghế sofa giường gỗ mở ra thành giường")],
    description: "Ban ngày là ghế dài, kéo ra thành giường khi cần, tiện cho nhà có khách.",
  },
  {
    ...base,
    slug: "ban-tho-go-cham",
    name: "Bàn thờ gỗ chạm",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    featured: true,
    images: [img("ban-tho-go-cham", 1, "Bàn thờ gỗ chạm hai tầng"), img("ban-tho-go-cham", 2, "Bàn thờ gỗ chạm có ngăn kéo"), img("ban-tho-go-cham", 3, "Bàn thờ gỗ chạm hoa văn")],
    description: "Bàn thờ gỗ chạm hoa văn, nhận đóng theo kích thước gian thờ của gia đình.",
  },
  {
    ...base,
    slug: "tu-tho-go-cham",
    name: "Tủ thờ gỗ chạm",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    images: [img("tu-tho-go-cham", 1, "Tủ thờ gỗ chạm hoa văn"), img("tu-tho-go-cham", 2, "Tủ thờ gỗ chạm nhiều ngăn"), img("tu-tho-go-cham", 3, "Tủ thờ gỗ chạm đặt trong nhà")],
    description: "Tủ thờ gỗ chạm hoa văn, nhiều ngăn chứa đồ thờ cúng.",
  },
  {
    ...base,
    slug: "bo-ban-ghe-go-cham-hoa",
    name: "Bộ bàn ghế gỗ chạm hoa",
    category: "phong-khach",
    material: GO_TU_NHIEN,
    images: [img("bo-ban-ghe-go-cham-hoa", 1, "Bộ bàn ghế gỗ chạm hoa tại cửa hàng"), img("bo-ban-ghe-go-cham-hoa", 2, "Các mẫu bàn ghế gỗ chạm hoa"), img("bo-ban-ghe-go-cham-hoa", 3, "Bộ bàn ghế gỗ chạm màu nâu đỏ")],
    description: "Bộ bàn ghế gỗ chạm hoa sang trọng cho phòng khách rộng.",
  },
  // ===== Phòng ăn
  {
    ...base,
    slug: "ban-an-go-mat-kinh",
    name: "Bộ bàn ăn gỗ mặt kính",
    category: "phong-an",
    material: GO_TU_NHIEN,
    featured: true,
    images: [img("ban-an-go-mat-kinh", 1, "Bộ bàn ăn gỗ vân nổi, mặt kính")],
    description: "Mặt bàn vân gỗ nổi, phủ kính dễ lau chùi, ghế tựa cao chắc chắn.",
  },
  {
    ...base,
    slug: "bo-ban-an-mat-kinh",
    name: "Bộ bàn ăn mặt kính 6 ghế",
    category: "phong-an",
    material: GO_TU_NHIEN,
    images: [img("bo-ban-an-mat-kinh", 1, "Bộ bàn ăn gỗ mặt kính 6 ghế"), img("bo-ban-an-mat-kinh", 2, "Bộ bàn ăn mặt kính đặt trong bếp"), img("bo-ban-an-mat-kinh", 3, "Bàn ăn gỗ mặt kính và ghế gỗ")],
    description: "Bàn ăn gỗ mặt kính kèm 6 ghế, hợp gia đình đông người.",
  },
  {
    ...base,
    slug: "ban-an-tron-mat-kinh",
    name: "Bàn ăn tròn mặt kính",
    category: "phong-an",
    material: GO_TU_NHIEN,
    featured: true,
    images: [img("ban-an-tron-mat-kinh", 1, "Bàn ăn tròn mặt kính có mâm xoay")],
    description: "Bàn ăn tròn mặt kính có mâm xoay, ngồi quây quần tiện gắp món.",
  },
];

export const getCategory = (slug: CategorySlug) =>
  categories.find((c) => c.slug === slug)!;

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productsIn = (slug: CategorySlug) =>
  products.filter((p) => p.category === slug);

export const featuredProducts = products.filter((p) => p.featured);
