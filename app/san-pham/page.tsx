// /san-pham — Danh sách sản phẩm, lọc theo danh mục / chất liệu / màu gỗ (REQUIREMENTS mục 5, 10)
import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { Container } from "@/components/ui/Container";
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
      <section className="bg-white pt-4 pb-14 sm:pt-6 lg:pb-22">
        <Container>
          <nav aria-label="Đường dẫn">
            <ol className="flex flex-wrap items-center gap-1.5 text-[14px] text-muted">
              <li className="flex items-center gap-1.5">
                <Link href="/" className="inline-flex min-h-11 items-center underline-offset-4 hover:text-wood-900 hover:underline">
                  Trang chủ
                </Link>
                <span aria-hidden>/</span>
              </li>
              <li>
                <span aria-current="page" className="font-semibold text-wood-900">Sản phẩm</span>
              </li>
            </ol>
          </nav>
          <Suspense fallback={<CatalogView />}>
            <ProductCatalog />
          </Suspense>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
