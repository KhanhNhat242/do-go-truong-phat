// Trang chủ – Section 4: Sản phẩm nổi bật
import { featuredProducts } from "@/data/products";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { ProductCard } from "@/components/product/ProductCard";

export function FeaturedProducts() {
  return (
    <section aria-labelledby="sp-noi-bat" className="bg-cream-100 py-15 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          id="sp-noi-bat"
          title="Mẫu nổi bật tại Trường Phát"
          action={
            <ButtonLink href="/san-pham" variant="outline">
              Xem tất cả <ArrowRightIcon className="size-4" />
            </ButtonLink>
          }
        />
        <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4 lg:gap-6">
          {featuredProducts.slice(0, 8).map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
