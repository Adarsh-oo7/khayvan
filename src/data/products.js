export const products = [
  {
    id: "oud-al-malabar",
    name: "Oud Al-Malabar",
    category: "Eau de Parfum",
    volume: "50 ml",
    price: 2499,
    notes: "Aged Agarwood · Black Pepper · Warm Amber",
    description:
      "A deep, resinous signature blending heritage Malabar spice with smoky aged agarwood and golden amber.",
    image: "/images/products/oud-al-malabar.svg",
    featured: true,
  },
  {
    id: "thalassery-spice-musk",
    name: "Thalassery Spice & Musk",
    category: "Extrait de Parfum",
    volume: "50 ml",
    price: 2199,
    notes: "Green Cardamom · Saffron · White Musk",
    description:
      "Inspired by the historic spice coast, pairing aromatic green cardamom and saffron with clean white musk.",
    image: "/images/products/thalassery-spice-musk.svg",
    featured: true,
  },
  {
    id: "royal-amber-noir",
    name: "Royal Amber Noir",
    category: "Concentrated Attar",
    volume: "12 ml",
    price: 1499,
    notes: "Resinous Amber · Labdanum · Smoked Vanilla",
    description:
      "Alcohol-free concentrated attar with a rich, lingering trail of dark amber and velvety vanilla.",
    image: "/images/products/royal-amber-noir.svg",
    featured: true,
  },
  {
    id: "saffron-rose-reserve",
    name: "Saffron & Rose Reserve",
    category: "Eau de Parfum",
    volume: "50 ml",
    price: 2299,
    notes: "Kashmiri Saffron · Damask Rose · Sandalwood",
    description:
      "A balanced floral-woody composition where luminous rose petals meet warm saffron threads.",
    image: "/images/products/saffron-rose-reserve.svg",
    featured: true,
  },
  {
    id: "mysore-sandalwood-pure",
    name: "Mysore Sandalwood Pure",
    category: "Concentrated Attar",
    volume: "12 ml",
    price: 1799,
    notes: "Aged Sandalwood · Cedarwood · Soft Musk",
    description:
      "Creamy, meditative sandalwood oil crafted in the traditional attar style for all-day warmth.",
    image: "/images/products/mysore-sandalwood-pure.svg",
    featured: false,
  },
  {
    id: "midnight-jasmine",
    name: "Midnight Jasmine (Mogra)",
    category: "Eau de Parfum",
    volume: "50 ml",
    price: 1899,
    notes: "Night Jasmine · Bergamot · Cashmere Wood",
    description:
      "Crisp evening jasmine lifted by bright bergamot and grounded in smooth cashmere wood.",
    image: "/images/products/midnight-jasmine.svg",
    featured: false,
  },
];

export function formatPrice(amount) {
  return `₹${Number(amount).toLocaleString("en-IN")}`;
}

