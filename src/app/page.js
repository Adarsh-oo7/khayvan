import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero / Banner Section */}
      <section className="relative overflow-hidden border-b border-[#d4af37]/20 bg-[#070709]">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[680px] h-[680px] rounded-full bg-[radial-gradient(circle,rgba(212,175,55,0.12)_0%,rgba(168,123,31,0.03)_50%,transparent_70%)] blur-3xl" />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#d4af37]/35 bg-[#121118]/80 text-[10px] sm:text-xs uppercase tracking-[0.3em] text-[#d4af37] mb-8">
            <span>A NEW CHAPTER BEGINS · {siteConfig.brand.locationShort}</span>
          </div>

          <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl tracking-[0.24em] uppercase font-light mb-2">
            <span className="gold-gradient-text drop-shadow-[0_10px_30px_rgba(212,175,55,0.22)]">
              {siteConfig.brand.name}
            </span>
          </h1>

          <p className="font-serif italic text-lg sm:text-2xl md:text-3xl text-[#d4af37]/90 tracking-[0.22em] uppercase mb-8">
            {siteConfig.brand.tagline}
          </p>

          <div className="flex items-center gap-3 mb-8 w-44">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#d4af37]/50" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#d4af37] shadow-[0_0_8px_#d4af37]" />
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#d4af37]/50" />
          </div>

          <p className="text-sm sm:text-base text-zinc-400 max-w-xl leading-relaxed mb-8">
            Crafted to inspire, designed to be remembered. Explore our curated
            collection of fine Eau de Parfums, Extraits, and traditional
            concentrated attars.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#d4af37] text-[#070709] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#c9b06b] transition-colors"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#about"
              className="inline-flex items-center px-7 py-3 rounded-md border border-[#d4af37]/40 text-xs uppercase tracking-[0.18em] text-[#f4f4f5] hover:border-[#d4af37] hover:text-[#d4af37] transition-colors"
            >
              Our Heritage
            </a>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-xs uppercase tracking-[0.22em] text-[#d4af37] mb-2">
              Signature Selection
            </p>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#f4f4f5] tracking-wide">
              Featured Fragrances
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#d4af37] hover:underline"
          >
            <span>View All Products</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Short About Section */}
      <section
        id="about"
        className="border-t border-[#d4af37]/20 bg-[#0b0a0f]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#d4af37] mb-3">
            {siteConfig.brand.subBrand} · {siteConfig.brand.locationShort}
          </p>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#f4f4f5] tracking-wide mb-5">
            Rooted in Malabar Craftsmanship
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-6">
            Born from the storied spice heritage of Thalassery,{" "}
            <span className="text-[#f4f4f5]">KHAYTHUB</span> brings together
            traditional attar-making and contemporary perfumery. Every bottle
            is composed in small batches using rich agarwood, warm resins,
            saffron, and botanical extracts for lasting depth and character.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#d4af37] hover:underline"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}

