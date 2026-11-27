import Image from "next/image";
import wordmark from "@/assets/images/keeplo-wordmark.svg";

/*
 * Keeplo primary wordmark (official SVG supplied by the client,
 * "word-mark-primary.svg"). In Figma the navbar logo sits in a 114x40 box
 * (91x32 on mobile) with some padding around the artwork, so the width set
 * by the caller matches the visible artwork, not the box.
 */
export function Logo({ className }: { className?: string }) {
  return <Image src={wordmark} alt="Keeplo" unoptimized className={className} />;
}
