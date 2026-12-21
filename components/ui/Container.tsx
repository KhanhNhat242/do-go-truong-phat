import type { ReactNode } from "react";

/**
 * Khung nội dung: rộng dần theo màn hình để không có khoảng trống thừa trên màn lớn.
 */
export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 2xl:max-w-[1600px] 2xl:px-14 ${className}`}>
      {children}
    </div>
  );
}
