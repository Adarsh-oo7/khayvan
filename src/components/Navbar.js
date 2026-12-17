"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
];

export default function Navbar() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#862f46]/15 bg-[#fcf7f0]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:h-16 sm:gap-4 sm:px-6">
        <Link href="/" aria-label="KhaytHUB Home" className="min-w-0 shrink-0">
          <img src="/images/brand/khaythub-horizontal-light.svg" alt="KhaytHUB" className="h-8 w-auto max-w-[165px] sm:h-10 sm:max-w-none md:h-11" />
        </Link>
        <nav aria-label="Primary navigation" className="flex items-center gap-4 sm:gap-8">
          {links.map(({ href, label }) => {
            const active = pathname === href || (href === "/shop" && pathname.startsWith("/shop/"));
            return (
              <Link key={href} href={href} aria-current={active ? "page" : undefined}
                className={`text-[11px] uppercase tracking-[0.16em] transition-colors sm:text-xs sm:tracking-[0.2em] ${active ? "font-semibold text-[#862f46]" : "text-[#351a24] hover:text-[#862f46]"}`}>
                {label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
