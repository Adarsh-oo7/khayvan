import Link from "next/link";
import BuyButton from "@/components/BuyButton";

export default function ProductCard({ product, studioPhoto, showFullImage = false, showBuy = false }) {
  const href = `/shop/${product.id}`;
  const cardPhoto = studioPhoto?.thumb || product.image;
  const needsBackdrop = Boolean(showFullImage && studioPhoto?.width && studioPhoto?.height && studioPhoto.width !== studioPhoto.height);
  let edgeBlend;
  if (needsBackdrop) {
    const inset = 50 * (1 - Math.min(studioPhoto.width, studioPhoto.height) / Math.max(studioPhoto.width, studioPhoto.height));
    const direction = studioPhoto.width > studioPhoto.height ? "to bottom" : "to right";
    edgeBlend = `linear-gradient(${direction}, transparent ${inset}%, black ${inset + 2.75}%, black ${100 - inset - 2.75}%, transparent ${100 - inset}%)`;
  }
  return (
    <article className="flex flex-col overflow-hidden rounded-md border border-[#862f46]/15 bg-white transition-colors hover:border-[#862f46]/45">
      <Link href={href} aria-label={`View ${product.name}`}
        className="relative isolate block aspect-square overflow-hidden border-b border-[#862f46]/10 bg-white">
        {needsBackdrop && (
          <span aria-hidden="true" className="pointer-events-none absolute -inset-10 bg-cover bg-center brightness-95 blur-2xl"
            style={{ backgroundImage: `url("${cardPhoto}")` }} />
        )}
        <img src={cardPhoto} alt={product.enquiryOnly ? `${product.name} retail box` : studioPhoto ? `${product.name} studio photograph` : product.name} loading="lazy" decoding="async"
          style={edgeBlend ? { maskImage: edgeBlend } : undefined}
          className={`relative block h-full w-full ${studioPhoto && !showFullImage ? "object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:hover:scale-[1.03]" : "object-contain"}`} />
      </Link>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <p className="mb-1 text-[11px] uppercase tracking-[0.18em] text-[#862f46]">
          {[product.concentration || product.brand || product.category, product.volume].filter(Boolean).join(" · ")}
        </p>
        <h3 className="mb-1.5 break-words font-serif text-lg font-medium tracking-wide text-[#351a24] sm:text-xl">{product.name}</h3>
        {product.summary && <p className="mb-3 text-sm leading-relaxed text-[#351a24]/75">{product.summary}</p>}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-3">
          <Link href={href} className="text-sm font-semibold text-[#862f46] hover:underline">
            View details &amp; photos <span className="sr-only">of {product.name}</span>
          </Link>
          {product.enquiryOnly ? (
            <span className="text-xs font-semibold text-[#351a24]/75">Enquiry only</span>
          ) : showBuy && <BuyButton name={product.name} />}
        </div>
      </div>
    </article>
  );
}
