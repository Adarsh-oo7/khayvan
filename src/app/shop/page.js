"use client";

import React, { useState } from "react";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

const categories = [
  "All",
  "Eau de Parfum",
  "Extrait de Parfum",
  "Concentrated Attar",
];

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <div className="border-b border-[#d4af37]/20 pb-8 mb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-[#d4af37] mb-2">
            KHAYTHUB Collection
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#f4f4f5] tracking-wide">
            Fine Fragrances &amp; Attars
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Filter by fragrance category"
          className="flex flex-wrap gap-2"
        >
          {categories.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 rounded-md text-xs uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#d4af37] text-[#070709] border-[#d4af37] font-semibold"
                    : "bg-[#121118] text-zinc-300 border-[#d4af37]/25 hover:border-[#d4af37]/60"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}

