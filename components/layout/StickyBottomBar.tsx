import Link from "next/link";
import { site } from "@/data/site";
import { HammerIcon, PhoneIcon, ZaloIcon } from "@/components/ui/Icons";

/** Thanh CTA dính đáy trên mobile: Gọi | Zalo | Đặt đóng (RULES R5.7) */
export function StickyBottomBar() {
  const item = "press flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-[14px] font-semibold";
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden">
      <div className="flex divide-x divide-line">
        <a href={site.phone.tel} className={`${item} bg-wood-900 text-white`}>
          <PhoneIcon className="size-5" />
          Gọi ngay
        </a>
        <a href={site.zalo} target="_blank" rel="noopener noreferrer" className={`${item} text-wood-900`}>
          <ZaloIcon className="size-6" />
          Chat Zalo
        </a>
        <Link href="/dong-do-theo-yeu-cau#dat-dong" className={`${item} text-wood-900`}>
          <HammerIcon className="size-5" />
          Đặt đóng
        </Link>
      </div>
    </div>
  );
}
