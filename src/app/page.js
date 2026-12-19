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
      enquiryOnly,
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
      enquiryOnly,
      studioPhoto: gallery[1],
    })
  );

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
            Explore a selection of perfumes from international fragrance houses,
            curated in Thalassery, Kerala.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-md bg-[#f2e8d8] text-[#351a24] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-white transition-colors"
            >
              <span>Browse Perfumes</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <a
              href="#about"
              className="inline-flex items-center px-7 py-3 rounded-md border border-[#f2e8d8]/45 text-xs uppercase tracking-[0.18em] text-[#f2e8d8] hover:border-[#f2e8d8] hover:bg-[#351a24]/30 transition-colors"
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
