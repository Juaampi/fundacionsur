import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export function Spark({
  className,
  ...props
}: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-block h-2.5 w-2.5 rounded-full bg-[radial-gradient(circle,_#f5d37a_0%,_#c5912e_55%,_transparent_70%)] shadow-[0_0_20px_rgba(197,145,46,0.5)]",
        className,
      )}
      {...props}
    />
  );
}
