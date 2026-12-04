import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { products } from "@/data/products";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div>
      {/* Hero / Banner Section (Cream & Dusty Rose on Burgundy per Brand Guide) */}
      <section className="bg-[#862f46] text-[#f2e8d8]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center flex flex-col items-center">
          <p className="text-xs uppercase tracking-[0.28em] text-[#cd7786] mb-6">
            A New Chapter Begins · {siteConfig.brand.locationShort}
          </p>

          <img
            src="/images/brand/khaythub-horizontal-cream.svg"
            alt="KhaytHUB"
            className="h-20 sm:h-28 md:h-32 w-auto mb-4"
          />

          <p className="font-serif italic text-lg sm:text-2xl text-[#f2e8d8]/90 tracking-[0.2em] uppercase mb-6">
            {siteConfig.brand.tagline}
          </p>

          <p className="text-sm sm:text-base text-[#f2e8d8]/85 max-w-xl leading-relaxed mb-8">
            Crafted to inspire, designed to be remembered. Explore our curated
            collection of fine Eau de Parfums, Extraits, and traditional
            concentrated attars.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#f2e8d8] text-[#351a24] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#about"
              className="inline-flex items-center px-7 py-3 rounded-md border border-[#f2e8d8]/45 text-xs uppercase tracking-[0.18em] text-[#f2e8d8] hover:border-[#f2e8d8] hover:bg-[#351a24]/30 transition-colors"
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
            <p className="text-xs uppercase tracking-[0.22em] text-[#862f46] mb-2">
              Signature Selection
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#351a24] tracking-wide font-medium">
              Featured Fragrances
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#862f46] font-semibold hover:underline"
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
        className="border-t border-[#862f46]/15 bg-[#f2e8d8]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16 text-center">
          <p className="text-xs uppercase tracking-[0.24em] text-[#862f46] mb-3">
            {siteConfig.brand.subBrand} · {siteConfig.brand.locationShort}
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#351a24] tracking-wide font-medium mb-5">
            Rooted in Malabar Craftsmanship
          </h2>
          <p className="text-sm sm:text-base text-[#351a24]/80 leading-relaxed mb-6">
            Born from the storied spice heritage of Thalassery,{" "}
            <span className="font-semibold text-[#862f46]">KhaytHUB</span>{" "}
            brings together traditional attar-making and contemporary
            perfumery. Every bottle is composed in small batches using rich
            agarwood, warm resins, saffron, and botanical extracts for lasting
            depth and character.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#862f46] font-semibold hover:underline"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
