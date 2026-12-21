// /san-pham — Danh sách sản phẩm, lọc theo 5 danh mục (REQUIREMENTS mục 5, 10)
import type { Metadata } from "next";
import { Suspense } from "react";
import { banners } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { CtaBand } from "@/components/layout/CtaBand";
import { CatalogView, ProductCatalog } from "@/components/product/ProductCatalog";

export const metadata: Metadata = {
  title: "Sản phẩm đồ gỗ",
  description:
    "Giường ngủ gỗ, combo phòng ngủ, tủ quần áo, đồ gỗ phòng khách và phòng ăn. Hàng có sẵn, nhận đóng theo yêu cầu, trả góp 0%.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHero
        title="Sản phẩm đồ gỗ Trường Phát"
        description="Giường, tủ quần áo, bàn ghế gỗ cho phòng ngủ, phòng khách, phòng ăn. Hàng có sẵn, nhận đóng theo yêu cầu."
        image={banners.showroom}
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Sản phẩm" }]}
      />
      <section className="bg-white py-14 lg:py-22">
        <Container>
          <Suspense fallback={<CatalogView active={null} />}>
            <ProductCatalog />
          </Suspense>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
