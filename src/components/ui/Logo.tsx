import React from "react";
import Image from "next/image";
import Link from "next/link";

interface LogoProps {
  className?: string;
  variant?: "full" | "monogram-only" | "white";
  size?: "sm" | "md" | "lg";
}

export const Logo: React.FC<LogoProps> = ({
  className = "",
  variant = "full",
  size = "md",
}) => {
  const sizeMap = {
    sm: { badge: 32, logoHeight: 27, mobileLogoHeight: 32 },
    md: { badge: 42, logoHeight: 34, mobileLogoHeight: 40 },
    lg: { badge: 56, logoHeight: 48, mobileLogoHeight: 48 },
  };

  const { badge, logoHeight, mobileLogoHeight } = sizeMap[size];
  const logoSrc =
    variant === "white"
      ? "/images/zollani-tech-logo-white.png"
      : "/images/zollani-tech-logo-color.png";

  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2.5 group transition-transform duration-200 hover:scale-[1.02] ${className}`}
      aria-label="Zollani Tech Home"
    >
      {variant === "monogram-only" ? (
        <Image
          src="/images/logo-badge.png"
          alt="Zollani Tech monogram"
          width={351}
          height={495}
          className="w-auto object-contain"
          style={{ height: badge }}
        />
      ) : (
        <>
          <Image
            src={logoSrc}
            alt="Zollani Tech"
            width={1259}
            height={206}
            className="hidden w-auto object-contain sm:block"
            style={{ height: logoHeight }}
          />
          <Image
            src={
              variant === "white"
                ? logoSrc
                : "/images/zollani-tech-logo-stacked.png"
            }
            alt=""
            aria-hidden="true"
            width={variant === "white" ? 1259 : 1051}
            height={variant === "white" ? 206 : 362}
            className="w-auto object-contain sm:hidden"
            style={{ height: mobileLogoHeight }}
          />
        </>
      )}
    </Link>
  );
};
