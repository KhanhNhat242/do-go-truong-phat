import { site } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { PhoneIcon } from "@/components/ui/Icons";
import { Logo } from "./Logo";
import { NavLinks } from "./NavLinks";
import { MobileMenu } from "./MobileMenu";

export const HEADER_H = "h-16 lg:h-[76px]";

export function Header() {
  return (
    <header className="glass-panel sticky top-0 z-40 border-b border-line">
      <Container className={`flex items-center justify-between gap-6 ${HEADER_H}`}>
        <Logo preload />
        <NavLinks />
        <div className="flex items-center gap-2">
          <a
            href={site.phone.tel}
            aria-label={`Gọi ${site.phone.display}`}
            className="press hidden size-11 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-wood-900 text-[15px] font-semibold text-white hover:bg-wood-700 lg:inline-flex xl:w-auto xl:px-5"
          >
            <PhoneIcon className="size-[18px]" />
            <span className="hidden xl:inline">{site.phone.display}</span>
          </a>
          <MobileMenu />
        </div>
      </Container>
    </header>
  );
}
