// Trang chủ – Section 8: 2 cửa hàng (FR-04)
import { stores } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { StoreCard } from "@/components/stores/StoreCard";

export function StoresSection() {
  return (
    <section aria-labelledby="cua-hang-title" className="bg-white py-14 lg:py-22">
      <Container>
        <SectionHeading
          id="cua-hang-title"
          title="Ghé 2 cửa hàng của Trường Phát"
          action={
            <ButtonLink href="/cua-hang" variant="outline">
              Xem chi tiết <ArrowRightIcon className="size-4" />
            </ButtonLink>
          }
        />
        <div className="grid gap-4 md:grid-cols-2 lg:gap-6">
          {stores.map((s, i) => (
            <StoreCard key={s.id} store={s} index={i} />
          ))}
        </div>
      </Container>
    </section>
  );
}
