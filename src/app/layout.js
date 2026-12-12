import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
  title: "KHAYTHUB · The Art of Fragrance | Thalassery",
  description:
    "Explore the perfume collection at KHAYTHUB by Thweeb in Thalassery, Kerala, with fragrance details and six photos per product.",
  keywords: [
    "Khaythub",
    "khaythub.com",
    "Fragrance",
    "Perfume",
    "Attar",
    "Thweeb",
    "Thalassery",
    "Kerala",
    "Art of Fragrance",
  ],
  metadataBase: new URL("https://khaythub.com"),
  openGraph: {
    title: "KHAYTHUB · The Art of Fragrance",
    description:
      "A curated collection of perfumes by KHAYTHUB in Thalassery, Kerala.",
    url: "https://khaythub.com",
    siteName: "KHAYTHUB",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#fcf7f0] text-[#351a24] min-h-screen flex flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
      </body>
    </html>
  );
}
