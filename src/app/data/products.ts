// Shared product catalog.
// NOTE: these are placeholder products to validate page structure —
// swap with real inventory later.
//
// `style` meaning per category:
//   Lamps        → type (Pendant, Floor, Table, Desk, Wall, Chandelier)
//   Plants       → type (Planters, Stands, Shelves, Hanging, Pots)
//   Letters      → typeface
//   Cool Objects → vibe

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
  isNew?: boolean;
}

export const products: Product[] = [
  // ---- Lamps ----
  {
    id: 1,
    name: "Arco Pendant",
    price: 289,
    category: "Lamps",
    style: "Pendant",
    image:
      "https://images.unsplash.com/photo-1758192261282-23491648a886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwcGVuZGFudCUyMGxhbXAlMjBvcmFuZ2V8ZW58MXx8fHwxNzczNTk3NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    gallery: [
      "https://images.unsplash.com/photo-1758192261282-23491648a886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwcGVuZGFudCUyMGxhbXAlMjBvcmFuZ2V8ZW58MXx8fHwxNzczNTk3NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=900&q=80",
      "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80",
    ],
    description:
      "A sculptural pendant in warm terracotta enamel. Hangs beautifully over dining tables and kitchen islands, casting a soft downward glow.",
    details: ["Enameled steel shade", "Adjustable cord (max 60\")", "E26 bulb, dimmer compatible", "16\" diameter"],
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Oslo Desk Lamp",
    price: 195,
    category: "Lamps",
    style: "Desk",
    image:
      "https://images.unsplash.com/photo-1743300873240-7c17e2f2fef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwZGVzayUyMGxhbXAlMjBicmFzc3xlbnwxfHx8fDE3NzM1OTc0NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Scandinavian task lighting with a pivoting brass shade and weighted base. Built for late nights at a teak desk.",
    details: ["Brushed brass finish", "Adjustable head", "In-line switch", "18\" height"],
  },
  {
    id: 3,
    name: "Nora Floor Lamp",
    price: 425,
    category: "Lamps",
    style: "Floor",
    image:
      "https://images.unsplash.com/photo-1685414639893-eea959b892e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwZmxvb3IlMjBsYW1wJTIwdHJpcG9kfGVufDF8fHx8MTc3MzU5NzQ2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Three splayed walnut legs and a linen drum shade — the classic tripod silhouette, scaled for living rooms and reading corners.",
    details: ["Solid walnut legs", "Natural linen shade", "Foot switch", "58\" height"],
    tag: "New Arrival",
    isNew: true,
  },
  {
    id: 4,
    name: "Milo Table Lamp",
    price: 165,
    category: "Lamps",
    style: "Table",
    image:
      "https://images.unsplash.com/photo-1763525398198-d154a309f356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwdGFibGUlMjBsYW1wJTIwY2VyYW1pY3xlbnwxfHx8fDE3NzM1OTc0NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "A glazed ceramic base in warm earth tones topped with an off-white drum shade. Sized for side tables and credenzas.",
    details: ["Glazed ceramic base", "Cotton drum shade", "Rotary switch", "22\" height"],
  },
  {
    id: 5,
    name: "Brass Wall Sconce",
    price: 135,
    category: "Lamps",
    style: "Wall",
    image:
      "https://images.unsplash.com/photo-1643376451524-4715c043be40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwd2FsbCUyMHNjb25jZSUyMGJyYXNzJTIwbGlnaHR8ZW58MXx8fHwxNzczNTk3NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "An articulated brass sconce that swings, pivots and folds flat. Perfect flanking a bed or framing a reading chair.",
    details: ["Articulated arm", "Brushed brass", "Hardwired or plug-in", "E12 bulb included"],
  },
  {
    id: 6,
    name: "Sputnik Chandelier",
    price: 589,
    category: "Lamps",
    style: "Chandelier",
    image:
      "https://images.unsplash.com/photo-1765282947675-2dd83fb46ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHV0bmlrJTIwY2hhbmRlbGllciUyMG1pZCUyMGNlbnR1cnl8ZW58MXx8fHwxNzczNTk3NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "An atomic-age icon. Twelve radiating brass arms throw warm light in every direction — the statement piece for dining rooms and entryways.",
    details: ["12 arms, brushed brass", "G9 LED bulbs included", "Adjustable ceiling rod", "Dimmer compatible"],
    tag: "Iconic",
  },
  {
    id: 7,
    name: "Elba Arc Lamp",
    price: 375,
    category: "Lamps",
    style: "Floor",
    image:
      "https://images.unsplash.com/photo-1599743732647-9d7747f05413?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYnJhc3MlMjBhcmMlMjBmbG9vciUyMGxhbXAlMjByZXRyb3xlbnwxfHx8fDE3NzM2NzAyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "A sweeping arc inspired by the classic 1962 Castiglioni design. The weighted marble base keeps the curve balanced over your sofa.",
    details: ["Brushed brass stem", "Marble base", "E26 bulb, dimmer compatible", "78\" max height"],
  },
  {
    id: 8,
    name: "Luna Mushroom Lamp",
    price: 210,
    category: "Lamps",
    style: "Table",
    image:
      "https://images.unsplash.com/photo-1751564360676-0482a3f32941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbXVzaHJvb20lMjB0YWJsZSUyMGxhbXAlMjB3aGl0ZXxlbnwxfHx8fDE3NzM2NzAyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Opal glass dome over a matching base — the softest ambient glow in the collection. A bedside classic since the 1960s.",
    details: ["Opal glass shade", "Touch dimmer", "LED bulb included", "14\" height"],
    tag: "New Arrival",
    isNew: true,
  },
  {
    id: 9,
    name: "Birch Pendant",
    price: 245,
    category: "Lamps",
    style: "Pendant",
    image:
      "https://images.unsplash.com/photo-1767692965523-094a310db890?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzY2FuZGluYXZpYW4lMjB3b29kZW4lMjBwZW5kYW50JTIwbGlnaHQlMjBtaW5pbWFsfGVufDF8fHx8MTc3MzY3MDIxMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Layered birch veneer diffuses light into a warm honey tone. Scandinavian craft for dining nooks and entryways.",
    details: ["Birch veneer shade", "Adjustable cord", "E26 bulb", "18\" diameter"],
    isNew: true,
  },

  // ---- Plants ----
  {
    id: 10,
    name: "Terracotta Planter",
    price: 45,
    category: "Plants",
    style: "Planters",
    image:
      "https://images.unsplash.com/photo-1643233963072-b38c7ff3e512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwY2VyYW1pYyUyMHBsYW50ZXIlMjB0ZXJyYWNvdHRhJTIwd2FybXxlbnwxfHx8fDE3NzM2OTE0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Hand-thrown terracotta with a raw, unglazed finish that patinas beautifully over time. Drainage hole and saucer included.",
    details: ["Unglazed terracotta", "Drainage hole + saucer", "8\" diameter", "Indoor / outdoor"],
    tag: "Best Seller",
  },
  {
    id: 11,
    name: "Brass Tripod Stand",
    price: 125,
    category: "Plants",
    style: "Stands",
    image:
      "https://images.unsplash.com/photo-1699330227262-5aa35b37e3bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYnJhc3MlMjBwbGFudCUyMHN0YW5kJTIwdHJpcG9kJTIwcmV0cm98ZW58MXx8fHwxNzczNjkxNDU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Three tapered brass legs cradle pots up to 10 inches. Lifts your greenery to eye level with vintage elegance.",
    details: ["Brushed brass", "Fits pots up to 10\"", "24\" height", "Felt floor pads"],
  },
  {
    id: 12,
    name: "Walnut Plant Shelf",
    price: 185,
    category: "Plants",
    style: "Shelves",
    image:
      "https://images.unsplash.com/photo-1708464679987-db85ae0f60d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwd29vZGVuJTIwcGxhbnQlMjBzaGVsZiUyMGludGVyaW9yfGVufDF8fHx8MTc3MzY5MTQ2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "A three-tier ladder shelf in solid walnut. Room for a full jungle — trailing pothos on top, statement monstera below.",
    details: ["Solid walnut", "3 tiers", "48\" height", "Flat-pack, easy assembly"],
    tag: "New Arrival",
    isNew: true,
  },
  {
    id: 13,
    name: "Macramé Hanger",
    price: 35,
    category: "Plants",
    style: "Hanging",
    image:
      "https://images.unsplash.com/photo-1714859100403-9ce3d12bdac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5naW5nJTIwbWFjcmFtZSUyMHBsYW50ZXIlMjBib2hvJTIwdmludGFnZXxlbnwxfHx8fDE3NzM2OTE0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Hand-knotted cotton rope hanger — a 70s staple that never left. Fits pots up to 8 inches, ceiling hook included.",
    details: ["100% cotton rope", "Fits pots up to 8\"", "40\" length", "Ceiling hook included"],
  },
  {
    id: 14,
    name: "Ceramic Pot Set",
    price: 68,
    category: "Plants",
    style: "Pots",
    image:
      "https://images.unsplash.com/photo-1740478949621-b30767fea89e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJhbWljJTIwcG90dGVyeSUyMHBsYW50ZXIlMjBiZWlnZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzczNjkxNDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "A set of three glazed ceramic pots in graduated sizes and complementary earth tones. Made to cluster on shelves and windowsills.",
    details: ["Set of 3 (4\", 6\", 8\")", "Matte glaze", "Drainage holes", "Earth-tone trio"],
  },
  {
    id: 15,
    name: "Wall Mounted Shelf",
    price: 95,
    category: "Plants",
    style: "Shelves",
    image:
      "https://images.unsplash.com/photo-1573584355722-20b870da775f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwd2FsbCUyMG1vdW50ZWQlMjBwbGFudCUyMHNoZWxmfGVufDF8fHx8MTc3MzY5MTQ2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "A solid walnut ledge with hidden brackets — display trailing plants, small ceramics or your custom letters.",
    details: ["Solid walnut", "Hidden bracket mount", "24\" x 6\"", "Hardware included"],
    tag: "Iconic",
  },
  {
    id: 16,
    name: "Terra Collection",
    price: 52,
    category: "Plants",
    style: "Pots",
    image:
      "https://images.unsplash.com/photo-1758187248411-0851bc2285ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdGVycmFjb3R0YSUyMHBvdCUyMHBsYW50ZXIlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc3MzY5MTQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Vintage-inspired terracotta pots with subtle ribbed texture. Sold as a pair — made for herbs and succulents.",
    details: ["Set of 2", "Ribbed terracotta", "Drainage holes", "5\" and 7\""],
  },
  {
    id: 17,
    name: "Oak Plant Stand",
    price: 145,
    category: "Plants",
    style: "Stands",
    image:
      "https://images.unsplash.com/photo-1747642547030-c9f73b27ff2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBwbGFudCUyMHN0YW5kJTIwbGVncyUyMG1vZGVybnxlbnwxfHx8fDE3NzM2OTE0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Solid oak legs with a mid-height platform — the little pedestal that makes any plant look intentional.",
    details: ["Solid oak", "Fits pots up to 12\"", "18\" height", "Water-resistant finish"],
    tag: "New Arrival",
    isNew: true,
  },
  {
    id: 18,
    name: "Stoneware Planter",
    price: 58,
    category: "Plants",
    style: "Planters",
    image:
      "https://images.unsplash.com/photo-1643233963072-b38c7ff3e512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwY2VyYW1pYyUyMHBsYW50ZXIlMjB0ZXJyYWNvdHRhJTIwd2FybXxlbnwxfHx8fDE3NzM2OTE0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description:
      "Speckled stoneware with a soft matte glaze. Heavier and more sculptural than terracotta — a planter that reads as pottery.",
    details: ["Glazed stoneware", "Drainage hole + saucer", "9\" diameter", "Indoor use"],
  },

  // ---- Letters ----
  {
    id: 19,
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
    id: 20,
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
    id: 21,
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
    id: 22,
    name: "Letter 'E' - Playfair",
    price: 35,
    category: "Letters",
    style: "Playfair",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900&q=80",
    description:
      "A single 3D-printed letter in Playfair Display. Want a full word with your choice of size and color? Use the letters configurator.",
    details: ["PLA+ premium filament", "Matte finish", "Adhesive strips included", "Medium (15 cm)"],
  },

  // ---- Cool Objects ----
  {
    id: 23,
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
    id: 24,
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
    id: 25,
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
    id: 26,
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
    id: 27,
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
    id: 28,
    name: "Abstract Wall Clock",
    price: 89,
    category: "Cool Objects",
    style: "Artistic",
    image: "https://images.unsplash.com/photo-1764930680939-bfed8542e40c?w=900&q=80",
    description:
      "A sculptural take on the classic starburst clock — brass rays, walnut accents, and a silent sweep movement.",
    details: ["Silent sweep movement", "Brass + walnut", "18\" diameter", "AA battery included"],
  },
  {
    id: 29,
    name: "Atomic Starburst Clock",
    price: 189,
    category: "Cool Objects",
    style: "Retro",
    image: "https://images.unsplash.com/photo-1509043759401-136742328bb3?w=900&q=80",
    description:
      "The definitive mid-century wall clock — a brass starburst that turns any wall into a focal point.",
    details: ["Brass rays", "Silent quartz movement", "22\" diameter", "AA battery included"],
    tag: "New Arrival",
    isNew: true,
  },
  {
    id: 30,
    name: "Retro Record Player",
    price: 425,
    category: "Cool Objects",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=900&q=80",
    description:
      "Bluetooth-enabled turntable with authentic vintage styling. Spin vinyl or stream — the cabinet looks the part either way.",
    details: ["Bluetooth + vinyl", "Built-in speakers", "Walnut cabinet", "33/45/78 RPM"],
    tag: "New Arrival",
    isNew: true,
  },
  {
    id: 31,
    name: "Brass Bar Cart",
    price: 389,
    category: "Cool Objects",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=900&q=80",
    description:
      "Two-tier rolling cart with smoked glass shelves and polished brass frame. Cocktail hour, the mid-century way.",
    details: ["Polished brass frame", "Smoked glass shelves", "Rolling casters", "30\" height"],
    tag: "New Arrival",
    isNew: true,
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
