"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="flex flex-col bg-[#121118] border border-[#d4af37]/20 rounded-md overflow-hidden hover:border-[#d4af37]/50 transition-colors">
      <div className="aspect-square w-full bg-[#0d0c11] border-b border-[#d4af37]/15 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#c9b06b] mb-1">
          {product.category} · {product.volume}
        </p>

        <h3 className="font-serif text-lg text-[#f4f4f5] tracking-wide mb-1.5">
          {product.name}
        </h3>

        <p className="text-xs text-zinc-400 leading-relaxed mb-4 flex-1">
          {product.notes}
        </p>

        <div className="pt-3 border-t border-[#d4af37]/15 flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-[#f4f4f5]">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#d4af37] text-[#070709] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#c9b06b] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Buy</span>
          </button>
        </div>
      </div>
    </article>
  );
}

