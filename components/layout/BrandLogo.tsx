import Link from "next/link";
import { PawPrint } from "lucide-react";
import { cn } from "@/lib/utils/cn";

type BrandLogoProps = {
  className?: string;
  href?: string;
  showText?: boolean;
};

export function BrandLogo({
  className,
  href = "/",
  showText = true,
}: BrandLogoProps) {
  const content = (
    <>
      <span className="flex h-9 w-9 shrink-0 rotate-[-8deg] items-center justify-center rounded-[0.8rem] bg-[#0f8a5f] text-white shadow-[0_8px_20px_rgba(15,138,95,0.22)]">
        <PawPrint aria-hidden="true" className="h-5 w-5" />
      </span>
      {showText ? (
        <span className="hidden text-xl font-extrabold text-[#10231a] sm:block">
          pawwcure
        </span>
      ) : null}
    </>
  );

  if (!href) {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {content}
      </div>
    );
  }

  return (
    <Link className={cn("flex items-center gap-2", className)} href={href}>
      {content}
    </Link>
  );
}
