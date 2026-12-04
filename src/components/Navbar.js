"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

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
    <header className="sticky top-0 z-40 w-full bg-[#fcf7f0]/95 backdrop-blur-md border-b border-[#862f46]/15">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center shrink-0"
          onClick={() => setMobileOpen(false)}
          aria-label="KhaytHUB Home"
        >
          <img
            src="/images/brand/khaythub-horizontal-light.svg"
            alt="KhaytHUB"
            className="h-10 sm:h-11 w-auto"
          />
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
                    ? "text-[#862f46] font-semibold"
                    : "text-[#351a24] hover:text-[#862f46]"
                }`}
              >
                {isCart && <ShoppingBag className="w-4 h-4 text-[#862f46]" />}
                <span>{link.label}</span>
                {isCart && (
                  <span className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-sm bg-[#862f46] text-[#f2e8d8] font-semibold text-[11px]">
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
            className="relative inline-flex items-center justify-center p-2 rounded-md border border-[#862f46]/25 bg-[#f2e8d8] text-[#351a24]"
          >
            <ShoppingBag className="w-4 h-4 text-[#862f46]" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[18px] h-[18px] px-1 rounded-sm bg-[#862f46] text-[#f2e8d8] text-[10px] font-bold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="p-2 rounded-md border border-[#862f46]/25 bg-[#f2e8d8] text-[#351a24] hover:text-[#862f46]"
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
          className="md:hidden border-t border-[#862f46]/15 bg-[#f2e8d8] px-4 py-4 flex flex-col gap-3"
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
                    ? "text-[#862f46] bg-[#fcf7f0] font-semibold"
                    : "text-[#351a24] hover:text-[#862f46]"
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
