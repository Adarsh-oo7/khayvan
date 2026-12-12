import Link from "next/link";

export const metadata = { title: "Browse Perfumes | KHAYTHUB", robots: { index: false, follow: true } };

export default function CartPage() {
  return (
    <section className="mx-auto max-w-xl px-4 py-16 text-center sm:px-6">
      <h1 className="font-serif text-3xl text-[#351a24]">Browse the Perfume Collection</h1>
      <p className="mb-6 mt-3 text-sm text-[#351a24]/75">Online checkout is not available.</p>
      <Link href="/shop" className="font-semibold text-[#862f46] underline">Explore perfumes</Link>
    </section>
  );
}
