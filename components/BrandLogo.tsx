import Image from "next/image";
import { withBase } from "@/lib/paths";

type BrandLogoProps = {
  light?: boolean;
  className?: string;
  size?: "sm" | "md";
  priority?: boolean;
};

const WIDTH = 1123;
const HEIGHT = 460;

export function BrandLogo({
  light = false,
  className = "",
  size = "md",
  priority = false,
}: BrandLogoProps) {
  const src = light ? "/logo/ji-apartment-white.svg" : "/logo/ji-apartment-brown.svg";
  const heightClass = size === "sm" ? "h-8 sm:h-9" : "h-9 md:h-11";

  return (
    <Image
      src={withBase(src)}
      alt="JI APARTMENT"
      width={WIDTH}
      height={HEIGHT}
      preload={priority}
      className={`${heightClass} w-auto ${className}`}
    />
  );
}
