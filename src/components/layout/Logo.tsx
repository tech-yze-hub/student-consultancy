import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/config/site";

export function Logo() {
  return (
    <Link
      href="/"
      className="flex min-h-11 items-center gap-2 font-display text-xl font-bold whitespace-nowrap"
    >
      <Image src={siteConfig.logo} alt="" width={36} height={36} unoptimized />
      {siteConfig.name}
    </Link>
  );
}
