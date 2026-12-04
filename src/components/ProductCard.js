"use client";

import React from "react";
import { ShoppingBag } from "lucide-react";
import { formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();

  return (
    <article className="flex flex-col bg-white border border-[#862f46]/15 rounded-md overflow-hidden hover:border-[#862f46]/45 transition-colors">
      <div className="aspect-square w-full bg-[#f2e8d8] border-b border-[#862f46]/10 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <p className="text-[11px] uppercase tracking-[0.18em] text-[#862f46] mb-1">
          {product.category} · {product.volume}
        </p>

        <h3 className="font-serif text-xl text-[#351a24] tracking-wide mb-1.5 font-medium">
          {product.name}
        </h3>

        <p className="text-xs text-[#351a24]/70 leading-relaxed mb-4 flex-1">
          {product.notes}
        </p>

        <div className="pt-3 border-t border-[#862f46]/10 flex items-center justify-between gap-3">
          <span className="text-base font-semibold text-[#351a24]">
            {formatPrice(product.price)}
          </span>

          <button
            type="button"
            onClick={() => addToCart(product)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-[#862f46] text-[#f2e8d8] text-xs font-semibold uppercase tracking-[0.14em] hover:bg-[#351a24] transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Buy</span>
          </button>
        </div>
      </div>
    </article>
  );
}
