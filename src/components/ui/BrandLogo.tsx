import Image from "next/image";
import localFont from "next/font/local";

const anton = localFont({
  src: "../../../public/fonts/anton-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
});

export function BrandLogo() {
  return (
    <span className="inline-flex h-10 shrink-0 items-center gap-1.5 text-foreground">
      <Image
        src="/acadiana-transparent-logo.png"
        alt=""
        width={96}
        height={96}
        sizes="32px"
        className="size-8 shrink-0 object-contain"
        loading="eager"
      />
      <span
        className={`${anton.className} whitespace-nowrap text-[18px] leading-none tracking-wide uppercase`}
      >
        Geaux<span className="text-brand dark:text-amber-400">337</span>
      </span>
    </span>
  );
}