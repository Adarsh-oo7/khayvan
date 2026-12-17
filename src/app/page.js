import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import perfumes from "@/data/perfume-galleries.json";
import ShopCatalog from "@/components/ShopCatalog";

export default function HomePage() {
  const products = perfumes.map(
    ({
      id,
      name,
      brand,
      category,
      concentration,
      volume,
      summary,
      image,
      gallery,
    }) => ({
      id,
      name,
      brand,
      category,
      concentration,
      volume,
      summary,
      image,
      studioPhoto: gallery[1],
    })
  );

  return (
    <div>
      {/* Hero / Banner Section (Cream & Dusty Rose on Burgundy per Brand Guide) */}
      <section className="bg-[#862f46] text-[#f2e8d8]">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-12 text-center sm:px-6 sm:py-20 md:py-24">
          <p className="mb-5 text-[11px] uppercase tracking-[0.24em] text-[#cd7786] sm:mb-6 sm:text-xs sm:tracking-[0.28em]">
            A New Chapter Begins · {siteConfig.brand.locationShort}
          </p>

          <img
            src="/images/brand/khaythub-horizontal-cream.svg"
            alt="KhaytHUB"
            className="mb-4 h-16 w-auto max-w-full sm:h-24 md:h-32"
          />

          <p className="mb-5 font-serif text-base uppercase italic tracking-[0.18em] text-[#f2e8d8]/90 sm:mb-6 sm:text-2xl sm:tracking-[0.2em]">
            {siteConfig.brand.tagline}
          </p>

          <p className="mb-7 max-w-xl text-sm leading-relaxed text-[#f2e8d8]/85 sm:mb-8 sm:text-base">
            Explore a selection of perfumes from international fragrance houses,
            curated in Thalassery, Kerala.
          </p>

          <div className="flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <a
              href="#collection"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-[#f2e8d8] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#351a24] transition-colors hover:bg-white sm:px-7"
            >
              <span>Browse Perfumes</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="#about"
              className="inline-flex items-center justify-center rounded-md border border-[#f2e8d8]/45 px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#f2e8d8] transition-colors hover:border-[#f2e8d8] hover:bg-[#351a24]/30 sm:px-7"
            >
              About Us
            </a>
          </div>
        </div>
      </section>

      {/* All Products Section */}
      <section
        id="collection"
        className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16"
      >
        <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 sm:flex-row sm:items-end">
          <div>
            <p className="mb-2 text-xs uppercase tracking-[0.22em] text-[#862f46]">
              Complete Collection
            </p>
            <h2 className="font-serif text-2xl font-medium tracking-wide text-[#351a24] sm:text-4xl">
              All Fragrances &amp; Personal Care
            </h2>
          </div>

          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#862f46] hover:underline"
          >
            <span>Open Dedicated Shop Page</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <ShopCatalog products={products} />
      </section>

      {/* Short About Section */}
      <section
        id="about"
        className="border-t border-[#862f46]/15 bg-[#f2e8d8]"
      >
        <div className="mx-auto max-w-4xl px-4 py-12 text-center sm:px-6 sm:py-16">
          <p className="mb-3 text-xs uppercase tracking-[0.24em] text-[#862f46]">
            {siteConfig.brand.subBrand} · {siteConfig.brand.locationShort}
          </p>
          <h2 className="mb-5 font-serif text-2xl font-medium tracking-wide text-[#351a24] sm:text-4xl">
            A Fragrance Collection in Thalassery
          </h2>
          <p className="mb-6 text-sm leading-relaxed text-[#351a24]/80 sm:text-base">
            KhaytHUB by Thweeb brings together perfumes from a range of
            fragrance houses. Browse by maker and scent profile, then open a
            product to see its bottle, packaging and confirmed details.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#862f46] hover:underline"
          >
            <span>Explore the Collection</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
