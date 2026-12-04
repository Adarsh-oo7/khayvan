import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export const metadata = {
  title: "KHAYTHUB · The Art of Fragrance | Thalassery",
  description:
    "A new fragrance experience crafted to inspire and designed to be remembered. Artisanal attars and fine perfumes by Thweeb, Thalassery · Kerala.",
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
      "Artisanal attars and fine perfumes by Thweeb, Thalassery · Kerala. khaythub.com",
    url: "https://khaythub.com",
    siteName: "KHAYTHUB",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased bg-[#fcf7f0] text-[#351a24] min-h-screen flex flex-col">
        <CartProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <WhatsAppFloat />
        </CartProvider>
      </body>
    </html>
  );
}
