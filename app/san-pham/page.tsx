// /san-pham — Danh sách sản phẩm, lọc theo danh mục / chất liệu / màu gỗ (REQUIREMENTS mục 5, 10)
import type { Metadata } from "next";
import { Suspense } from "react";
import { banners } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { CatalogHero } from "@/components/product/CatalogHero";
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
      <CatalogHero
        title="Sản phẩm đồ gỗ"
        description="Giường ngủ, combo phòng ngủ, tủ quần áo, đồ gỗ phòng khách và phòng ăn. Hàng có sẵn, nhận đóng theo yêu cầu."
        image={banners.showroom}
        imagePosition="center 70%"
        crumbs={[{ href: "/", label: "Trang chủ" }, { label: "Sản phẩm" }]}
      />
      <section id="danh-sach" className="scroll-mt-20 bg-white pt-8 pb-14 sm:pt-10 lg:pt-14 lg:pb-22">
        <Container>
          <Suspense fallback={<CatalogView />}>
            <ProductCatalog />
          </Suspense>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
