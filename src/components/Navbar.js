"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useCart } from "@/context/CartContext";

function BrandEmblem() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      fill="none"
      className="w-8 h-8 shrink-0"
      aria-hidden="true"
    >
      <rect width="32" height="32" rx="6" fill="#070709" />
      <circle
        cx="16"
        cy="16"
        r="13"
        stroke="#d4af37"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M16 6L17.5 13.5L25 15L17.5 16.5L16 24L14.5 16.5L7 15L14.5 13.5L16 6Z"
        fill="#d4af37"
      />
    </svg>
  );
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/shop", label: "Shop" },
  { href: "/cart", label: "Cart" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { cartCount } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070709]/95 backdrop-blur-md border-b border-[#d4af37]/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-3 group"
          onClick={() => setMobileOpen(false)}
        >
          <BrandEmblem />
          <div className="flex flex-col">
            <span className="font-serif text-lg sm:text-xl tracking-[0.22em] gold-gradient-text font-normal">
              {siteConfig.brand.name}
            </span>
            <span className="text-[10px] tracking-[0.22em] text-[#c9b06b] uppercase hidden sm:block">
              {siteConfig.brand.tagline}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            const isCart = link.href === "/cart";
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-label={
                  isCart ? `Shopping cart with ${cartCount} items` : undefined
                }
                className={`inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] transition-colors ${
                  isActive
                    ? "text-[#d4af37] font-semibold"
                    : "text-zinc-300 hover:text-[#d4af37]"
                }`}
              >
                {isCart && <ShoppingBag className="w-4 h-4 text-[#d4af37]" />}
                <span>{link.label}</span>
                {isCart && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-sm bg-[#d4af37] text-[#070709] font-semibold text-[11px]">
                    {cartCount}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Actions */}
        <div className="flex items-center gap-3 md:hidden">
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center justify-center p-2 rounded-md border border-[#d4af37]/30 bg-[#121118] text-[#f4f4f5]"
          >
            <ShoppingBag className="w-4 h-4 text-[#d4af37]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-sm bg-[#d4af37] text-[#070709] text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 rounded-md border border-[#d4af37]/30 bg-[#121118] text-zinc-200 hover:text-[#d4af37]"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#d4af37]/20 bg-[#0b0a0f] px-4 py-4 flex flex-col gap-3"
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`py-2 px-2 rounded-md text-xs uppercase tracking-[0.2em] ${
                  isActive
                    ? "text-[#d4af37] bg-[#121118] font-semibold"
                    : "text-zinc-300 hover:text-[#d4af37]"
                }`}
              >
                {link.label}
                {link.href === "/cart" ? ` (${cartCount})` : ""}
              </Link>
            );
          })}
        </nav>
      )}
    </header>
  );
}

