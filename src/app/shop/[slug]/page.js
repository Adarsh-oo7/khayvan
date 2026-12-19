import Link from "next/link";
import { notFound } from "next/navigation";
import BuyButton from "@/components/BuyButton";
import PerfumeGallery from "@/components/PerfumeGallery";
import perfumeGalleries from "@/data/perfume-galleries.json";
import { siteConfig } from "@/config/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return perfumeGalleries.map(({ id }) => ({ slug: id }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = perfumeGalleries.find(({ id }) => id === slug);
  if (!product) return {};
  const title = `${product.name} | KHAYTHUB`;
  const description = [product.description, product.volume ? `Pack size: ${product.volume}.` : null].filter(Boolean).join(" ");
  return {
    title, description,
    alternates: { canonical: `/shop/${product.id}` },
    openGraph: { title, description, url: `/shop/${product.id}`, images: [{ url: product.gallery[0].src, alt: product.name }] },
  };
}

export default async function PerfumePage({ params }) {
  const { slug } = await params;
  const product = perfumeGalleries.find(({ id }) => id === slug);
  if (!product) notFound();

  const facts = [
    ["Brand", product.brand],
    ["Product type", product.category],
    [product.category === "Gift Set" ? "Includes" : "Concentration", product.concentration],
    ["Pack size", product.volume],
    ["Scent notes", product.notes?.join(" · ")],
  ].filter(([, value]) => Boolean(value));

  const enquiry = `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent(`Product enquiry: ${product.name}`)}`;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 sm:py-14">
      <Link href="/shop" className="text-sm font-semibold text-[#862f46] hover:underline">← Back to shop</Link>
      <header className="mb-7 mt-6">
        <p className="text-xs uppercase tracking-[0.24em] text-[#862f46]">{product.brand || "KhaytHUB Collection"}</p>
        <h1 className="mt-2 font-serif text-3xl text-[#351a24] sm:text-4xl">{product.name}</h1>
      </header>
      {product.enquiryOnly ? (
        <figure className="max-w-xl">
          <a href={product.gallery[0].src} target="_blank" rel="noreferrer"
             aria-label={`Open full-size packaging photo: ${product.name}`}
             className="block overflow-hidden rounded-md border border-[#862f46]/15 bg-white">
            <img src={product.gallery[0].src} alt={`${product.name}: retail box front`}
              width={product.gallery[0].width} height={product.gallery[0].height}
              className="aspect-square w-full object-contain" decoding="async" />
          </a>
          <figcaption className="mt-3 text-sm text-[#351a24]/75">Packaging photo only. The burner and plug are not shown out of the box.</figcaption>
        </figure>
      ) : (
        <>
          <PerfumeGallery name={product.name} images={product.gallery} />
          <p className="mt-2 text-xs text-[#351a24]/65">AI-styled product visuals. For ingredients and batch details, refer to the physical packaging.</p>
        </>
      )}
      <section aria-labelledby="product-details" className="mt-8 rounded-md border border-[#862f46]/15 bg-white p-5 sm:p-7">
        <h2 id="product-details" className="font-serif text-2xl text-[#351a24]">About this product</h2>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#351a24]/80">{product.description}</p>
        <dl className="mt-5 grid gap-4 border-t border-[#862f46]/15 pt-5 text-sm sm:grid-cols-2">
          {facts.map(([label, value]) => (
            <div key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="mt-1 text-[#351a24]/80">{value}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-6 flex flex-wrap items-center gap-4">
          {product.enquiryOnly ? <span className="text-xs font-semibold text-[#351a24]/75">Enquiry only</span> : <BuyButton name={product.name} />}
          <a href={enquiry} className="text-sm font-semibold text-[#862f46] hover:underline">
            Enquire about this product
          </a>
        </div>
      </section>
    </div>
  );
}
