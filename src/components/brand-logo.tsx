import Image from "next/image";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  alt?: string;
  className?: string;
  imageClassName?: string;
  priority?: boolean;
  size?: number;
};

export function BrandLogo({
  alt = "Logo Fundación Sur Escuela de Oficios 15 años",
  className,
  imageClassName,
  priority = false,
  size = 120,
}: BrandLogoProps) {
  return (
    <div
      className={cn(
        "relative isolate overflow-hidden rounded-full border border-slate-200 bg-white shadow-[0_14px_30px_rgba(2,12,33,0.26)]",
        className,
      )}
      style={{ width: size, height: size }}
    >
      <div className="relative h-full w-full">
        <Image
          src="/brand/fundacion-sur-15-anos-logo.png"
          alt={alt}
          fill
          priority={priority}
          sizes={`${size}px`}
          className={cn(
            "object-contain p-[3%]",
            imageClassName,
          )}
        />
      </div>
    </div>
  );
}
