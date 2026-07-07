// Shared product catalog.
// NOTE: these are placeholder products to validate page structure —
// swap with real inventory later.

export interface Product {
  id: number;
  name: string;
  price: number;
  category: "Lamps" | "Plants" | "Letters" | "Cool Objects";
  style: string;
  image: string;
  gallery?: string[];
  description: string;
  details: string[];
  tag?: string;
}

export const products: Product[] = [
  // Lamps
  {
    id: 1,
    name: "Arc Floor Lamp",
    price: 249,
    category: "Lamps",
    style: "Modern",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=80",
    gallery: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=900&q=80",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80",
    ],
    description:
      "A sweeping arc silhouette inspired by the classic 1962 Castiglioni design. The weighted marble base keeps the dramatic curve perfectly balanced over your sofa or reading chair.",
    details: ["Brushed brass stem", "Carrara-style marble base", "E26 bulb, dimmer compatible", "78\" max height"],
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Tripod Table Lamp",
    price: 189,
    category: "Lamps",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1541140134513-85a161dc4a00?w=900&q=80",
    description:
      "Three splayed walnut legs and a linen drum shade — the quintessential mid-century table lamp, scaled for side tables and credenzas.",
    details: ["Solid walnut legs", "Natural linen shade", "In-line rotary switch", "22\" height"],
  },
  {
    id: 3,
    name: "Sputnik Chandelier",
    price: 399,
    category: "Lamps",
    style: "Vintage",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80",
    description:
      "An atomic-age icon. Twelve radiating brass arms throw warm light in every direction — the statement piece for dining rooms and entryways.",
    details: ["12 arms, brushed brass", "G9 LED bulbs included", "Adjustable ceiling rod", "Dimmer compatible"],
    tag: "Iconic",
  },
  {
    id: 4,
    name: "Brass Desk Lamp",
    price: 159,
    category: "Lamps",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=900&q=80",
    description:
      "A task lamp with a pivoting shade and weighted base, finished in warm brushed brass. Built for late nights at a teak desk.",
    details: ["Adjustable head", "Brushed brass finish", "USB charging port", "18\" height"],
  },
  // Plants
  {
    id: 5,
    name: "Terracotta Planter",
    price: 45,
    category: "Plants",
    style: "Planters",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=900&q=80",
    description:
      "Hand-thrown terracotta with a raw, unglazed finish that patinas beautifully over time. Drainage hole and saucer included.",
    details: ["Unglazed terracotta", "Drainage hole + saucer", "8\" diameter", "Indoor / outdoor"],
  },
  {
    id: 6,
    name: "Ceramic Pot Set",
    price: 79,
    category: "Plants",
    style: "Planters",
    image: "https://images.unsplash.com/photo-1591958911259-bee2b5580a57?w=900&q=80",
    description:
      "A set of three glazed ceramic pots in graduated sizes and complementary earth tones. Made to cluster on shelves and windowsills.",
    details: ["Set of 3 (4\", 6\", 8\")", "Matte glaze", "Drainage holes", "Earth-tone trio"],
  },
  {
    id: 7,
    name: "Wire Plant Stand",
    price: 89,
    category: "Plants",
    style: "Stands",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=900&q=80",
    description:
      "Powder-coated steel wire in a hairpin-leg profile lifts your plants to eye level. Fits pots up to 10 inches.",
    details: ["Powder-coated steel", "Fits pots up to 10\"", "24\" height", "Felt floor pads"],
  },
  {
    id: 8,
    name: "Floating Shelf",
    price: 65,
    category: "Plants",
    style: "Shelves",
    image: "https://images.unsplash.com/photo-1616464916567-a56f6e9e0497?w=900&q=80",
    description:
      "A solid walnut ledge with hidden brackets — display trailing plants, small ceramics or your custom letters.",
    details: ["Solid walnut", "Hidden bracket mount", "24\" x 6\"", "Hardware included"],
  },
  // Letters
  {
    id: 9,
    name: "Letter 'H' - Playfair",
    price: 35,
    category: "Letters",
    style: "Playfair",
    image: "https://images.unsplash.com/photo-1604871000636-074fa5117945?w=900&q=80",
    description:
      "A single 3D-printed letter in Playfair Display. Want a full word with your choice of size and color? Use the letters configurator.",
    details: ["PLA+ premium filament", "Matte finish", "Adhesive strips included", "Medium (15 cm)"],
  },
  {
    id: 10,
    name: "Letter 'O' - Bodoni",
    price: 35,
    category: "Letters",
    style: "Bodoni",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80",
    description:
      "A single 3D-printed letter in Bodoni. Want a full word with your choice of size and color? Use the letters configurator.",
    details: ["PLA+ premium filament", "Matte finish", "Adhesive strips included", "Medium (15 cm)"],
  },
  {
    id: 11,
    name: "Letter 'M' - Futura",
    price: 35,
    category: "Letters",
    style: "Futura",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900&q=80",
    description:
      "A single 3D-printed letter in Futura. Want a full word with your choice of size and color? Use the letters configurator.",
    details: ["PLA+ premium filament", "Matte finish", "Adhesive strips included", "Medium (15 cm)"],
  },
  {
    id: 12,
    name: "Letter 'E' - Playfair",
    price: 35,
    category: "Letters",
    style: "Playfair",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80",
    description:
      "A single 3D-printed letter in Playfair Display. Want a full word with your choice of size and color? Use the letters configurator.",
    details: ["PLA+ premium filament", "Matte finish", "Adhesive strips included", "Medium (15 cm)"],
  },
  // Cool Objects
  {
    id: 13,
    name: "8-Ball Rug",
    price: 149,
    category: "Cool Objects",
    style: "Playful",
    image: "https://images.unsplash.com/photo-1759173084016-08b0fffd377c?w=900&q=80",
    description:
      "A tufted statement rug shaped like a giant 8-ball. Equal parts pop art and floor cushion — instant character for any corner.",
    details: ["Hand-tufted", "36\" diameter", "Non-slip backing", "Spot clean"],
  },
  {
    id: 14,
    name: "Neon Sign Art",
    price: 199,
    category: "Cool Objects",
    style: "Modern",
    image: "https://images.unsplash.com/photo-1766329146400-662caf5d1161?w=900&q=80",
    description:
      "LED neon on a clear acrylic backing. Warm glow, low consumption, and a dimmer to set the mood.",
    details: ["LED neon flex", "Acrylic backing", "Dimmer included", "Wall mount kit"],
  },
  {
    id: 15,
    name: "Vintage Rotary Phone",
    price: 125,
    category: "Cool Objects",
    style: "Retro",
    image: "https://images.unsplash.com/photo-1694537664637-45b5d278dccc?w=900&q=80",
    description:
      "A restored rotary telephone from the 1960s. Fully functional on landlines — or simply the best-looking sculpture on your shelf.",
    details: ["Restored original", "Working rotary dial", "Cloth-wrapped cord", "Bakelite body"],
  },
  {
    id: 16,
    name: "Geometric Mirror",
    price: 179,
    category: "Cool Objects",
    style: "Contemporary",
    image: "https://images.unsplash.com/photo-1760047578358-bffbd05b3390?w=900&q=80",
    description:
      "An asymmetric mirror framed in powder-coated steel. Leans casual against the wall or hangs as a focal point.",
    details: ["Powder-coated steel frame", "32\" x 24\"", "Hang or lean", "Hardware included"],
  },
  {
    id: 17,
    name: "Vintage Turntable",
    price: 299,
    category: "Cool Objects",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1698074890098-63d01b33ccfd?w=900&q=80",
    description:
      "Belt-driven turntable with a walnut plinth and built-in preamp. Analog warmth that matches the rest of your living room.",
    details: ["Belt drive, 33/45 RPM", "Walnut veneer plinth", "Built-in preamp", "RCA + Bluetooth out"],
  },
  {
    id: 18,
    name: "Abstract Wall Clock",
    price: 89,
    category: "Cool Objects",
    style: "Artistic",
    image: "https://images.unsplash.com/photo-1764930680939-bfed8542e40c?w=900&q=80",
    description:
      "A sculptural take on the classic starburst clock — brass rays, walnut accents, and a silent sweep movement.",
    details: ["Silent sweep movement", "Brass + walnut", "18\" diameter", "AA battery included"],
  },
];

export function getProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getRelated(product: Product, count = 4): Product[] {
  const sameCategory = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  const others = products.filter(
    (p) => p.category !== product.category && p.id !== product.id
  );
  return [...sameCategory, ...others].slice(0, count);
}

export function formatPrice(price: number): string {
  return `$${price}`;
}
