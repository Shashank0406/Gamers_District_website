import Image from "next/image";
import { BRAND } from "@/lib/constants";

type BrandLogoProps = {
  className?: string;
  imageClassName?: string;
  priority?: boolean;
};

export default function BrandLogo({
  className = "",
  imageClassName = "",
  priority = false,
}: BrandLogoProps) {
  return (
    <span className={`block ${className}`}>
      <Image
        src="/branding/gamers-district-logo.png"
        alt={`${BRAND.name} logo`}
        width={1942}
        height={809}
        priority={priority}
        className={`h-auto w-full ${imageClassName}`}
      />
    </span>
  );
}
