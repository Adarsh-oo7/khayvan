"use client";

import { useId, useState } from "react";
import ProductCard from "@/components/ProductCard";

const fieldClass = "mt-1.5 w-full rounded-md border border-[#862f46]/30 bg-white px-3 py-2.5 text-sm text-[#351a24] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#862f46]";

export default function ShopCatalog({ products }) {
  const [query, setQuery] = useState("");
  const [brand, setBrand] = useState("");
  const [type, setType] = useState("");
  const prefix = useId();
  const brands = Array.from(new Set(products.map((p) => p.brand).filter(Boolean))).sort((a, b) => a.localeCompare(b));
  const productType = (p) => p.category === "Perfume" ? p.concentration || p.category : p.category;
  const types = Array.from(new Set(products.map(productType).filter(Boolean))).sort((a, b) => a.localeCompare(b));
  const f = (value) => value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
  const tokens = f(query.trim()).split(/\s+/).filter(Boolean);
  const shown = products.filter((p) =>
    (!brand || p.brand === brand) && (!type || productType(p) === type) &&
    tokens.every((word) => f([p.name, p.brand, p.category, p.concentration, p.summary, p.volume].filter(Boolean).join(" ")).includes(word))
  );
  const reset = () => { setQuery(""); setBrand(""); setType(""); };
  const filtered = query !== "" || brand !== "" || type !== "";

  return (
    <>
      <section aria-labelledby={`${prefix}-title`} className="mb-6 rounded-md border border-[#862f46]/15 bg-white p-4 sm:p-5">
        <h2 id={`${prefix}-title`} className="font-serif text-lg font-semibold text-[#351a24]">Find a product</h2>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] lg:items-end">
          <label className="text-xs font-semibold text-[#351a24] sm:col-span-2 lg:col-span-1">
            Search
            <input type="search" className={fieldClass} value={query}
              placeholder="Name, brand or product type" onChange={(event) => setQuery(event.target.value)} />
          </label>
          <label className="text-xs font-semibold text-[#351a24]">
            Brand
            <select className={fieldClass} value={brand} onChange={(event) => setBrand(event.target.value)}>
              <option value="">All brands</option>
              {brands.map((option) => <option value={option} key={option}>{option}</option>)}
            </select>
          </label>
          <label className="text-xs font-semibold text-[#351a24]">
            Product type
            <select className={fieldClass} value={type} onChange={(event) => setType(event.target.value)}>
              <option value="">All product types</option>
              {types.map((option) => <option value={option} key={option}>{option}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-3 flex min-h-7 flex-wrap items-center justify-between gap-2">
          <p role="status" className="text-sm text-[#351a24]/75">
            {shown.length} {shown.length === 1 ? "product" : "products"}{filtered ? ` of ${products.length}` : ""}
          </p>
          {filtered && (
            <button type="button" onClick={reset} className="text-sm font-semibold text-[#862f46] underline-offset-4 hover:underline">
              Clear filters
            </button>
          )}
        </div>
      </section>
      {shown.length ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((product) => <ProductCard key={product.id} product={product} studioPhoto={product.studioPhoto} showFullImage showBuy />)}
        </div>
      ) : (
        <p className="rounded-md border border-[#862f46]/15 bg-white px-5 py-8 text-center text-sm text-[#351a24]">
          No products match. Try a different search or clear the filters.
        </p>
      )}
    </>
  );
}
