// Trang chủ – Section 3: 5 danh mục sản phẩm (REQUIREMENTS 5.1, 9.4, 9.5)
// Bố cục 3 cột theo mẫu: thông tin danh mục đang chọn + hàng chờ ảnh nhỏ | ảnh lớn | danh sách danh mục.
// Section ghim khi cuộn; mỗi nấc cuộn chuyển sang danh mục kế tiếp (CategoryShowcase, client).
// Danh mục chưa có sản phẩm tự ẩn (vd Phòng khách / Phòng ăn khi sale chưa xác nhận Q3).
import { categories, productsIn } from "@/data/products";
import { CategoryShowcase, type ShowcaseItem } from "@/components/home/CategoryShowcase";

export function CategoryGrid() {
  const items: ShowcaseItem[] = categories
    .map((c) => {
      const products = productsIn(c.slug);
      const image = c.images[0];
      return {
        slug: c.slug,
        name: c.name,
        description: c.description,
        count: products.length,
        href: `/san-pham?danh-muc=${c.slug}`,
        image,
      };
    })
    .filter((c) => c.count > 0);

  return <CategoryShowcase items={items} />;
}
