import perfumeGalleries from "@/data/perfume-galleries.json";
import ShopCatalog from "@/components/ShopCatalog";

export const metadata = {
  title: "Fragrances, Gift Sets & Personal Care | KHAYTHUB, Thalassery",
  description: "Browse perfumes, fragrance gift sets and personal care at KHAYTHUB in Thalassery. See product details and photos.",
  alternates: { canonical: "/shop" },
};

export default function ShopPage() {
  const cover = perfumeGalleries.find((product) => product.id === "arabiyat-jawharat-al-hayat").gallery[1];
  const products = perfumeGalleries.map(({ id, name, brand, category, concentration, volume, summary, image, enquiryOnly, gallery }) => ({
    id, name, brand, category, concentration, volume, summary, image, enquiryOnly, studioPhoto: gallery[1],
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 pb-12 pt-6 sm:px-6 sm:pb-16 sm:pt-8">
      <header className="mb-6 flex flex-col overflow-hidden rounded-md bg-[#39202c] text-[#fff4e4] sm:mb-8 md:grid md:grid-cols-[1.1fr_0.9fr]">
        <div className="flex flex-col justify-center px-5 py-7 sm:px-10 sm:py-10">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.2em] text-[#e9bf9e]">KhaytHUB · Thalassery</p>
          <h1 className="font-serif text-3xl leading-tight sm:text-5xl">Fragrance &amp; Personal Care</h1>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#fff4e4]/85 sm:text-base">
            Explore perfumes, fragrance gift sets and everyday personal care, selected in Thalassery.
          </p>
        </div>
        <img src={cover.src} srcSet={`${cover.thumb} 480w, ${cover.src} 1200w`}
          sizes="(min-width: 1152px) 500px, (min-width: 768px) 45vw, 100vw"
          width={480} height={320} fetchPriority="high"
          alt="Arabiyat Jawharat Al Hayat perfume bottle and floral carton in warm studio light"
          className="block h-full w-full object-cover" />
      </header>

      <ShopCatalog products={products} />
    </div>
  );
}
