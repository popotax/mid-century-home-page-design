import { useState } from "react";
import { useSearchParams } from "react-router";
import { ShoppingBag, Filter } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

// All products from all categories
const allProducts = [
  // Lamps
  {
    id: 1,
    name: "Arc Floor Lamp",
    price: "$249",
    category: "Lamps",
    style: "Modern",
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500&q=80",
  },
  {
    id: 2,
    name: "Tripod Table Lamp",
    price: "$189",
    category: "Lamps",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1541140134513-85a161dc4a00?w=500&q=80",
  },
  {
    id: 3,
    name: "Sputnik Chandelier",
    price: "$399",
    category: "Lamps",
    style: "Vintage",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80",
  },
  {
    id: 4,
    name: "Brass Desk Lamp",
    price: "$159",
    category: "Lamps",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=500&q=80",
  },
  // Plants
  {
    id: 5,
    name: "Terracotta Planter",
    price: "$45",
    category: "Plants",
    style: "Planters",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=500&q=80",
  },
  {
    id: 6,
    name: "Ceramic Pot Set",
    price: "$79",
    category: "Plants",
    style: "Planters",
    image: "https://images.unsplash.com/photo-1591958911259-bee2b5580a57?w=500&q=80",
  },
  {
    id: 7,
    name: "Wire Plant Stand",
    price: "$89",
    category: "Plants",
    style: "Stands",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?w=500&q=80",
  },
  {
    id: 8,
    name: "Floating Shelf",
    price: "$65",
    category: "Plants",
    style: "Shelves",
    image: "https://images.unsplash.com/photo-1616464916567-a56f6e9e0497?w=500&q=80",
  },
  // Letters
  {
    id: 9,
    name: "Letter 'H' - Playfair",
    price: "$35",
    category: "Letters",
    style: "Playfair",
    image: "https://images.unsplash.com/photo-1604871000636-074fa5117945?w=500&q=80",
  },
  {
    id: 10,
    name: "Letter 'O' - Bodoni",
    price: "$35",
    category: "Letters",
    style: "Bodoni",
    image: "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?w=500&q=80",
  },
  {
    id: 11,
    name: "Letter 'M' - Futura",
    price: "$35",
    category: "Letters",
    style: "Futura",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=500&q=80",
  },
  {
    id: 12,
    name: "Letter 'E' - Playfair",
    price: "$35",
    category: "Letters",
    style: "Playfair",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=500&q=80",
  },
  // Cool Objects
  {
    id: 13,
    name: "8-Ball Rug",
    price: "$149",
    category: "Cool Objects",
    style: "Playful",
    image: "https://images.unsplash.com/photo-1759173084016-08b0fffd377c?w=500&q=80",
  },
  {
    id: 14,
    name: "Neon Sign Art",
    price: "$199",
    category: "Cool Objects",
    style: "Modern",
    image: "https://images.unsplash.com/photo-1766329146400-662caf5d1161?w=500&q=80",
  },
  {
    id: 15,
    name: "Vintage Rotary Phone",
    price: "$125",
    category: "Cool Objects",
    style: "Retro",
    image: "https://images.unsplash.com/photo-1694537664637-45b5d278dccc?w=500&q=80",
  },
  {
    id: 16,
    name: "Geometric Mirror",
    price: "$179",
    category: "Cool Objects",
    style: "Contemporary",
    image: "https://images.unsplash.com/photo-1760047578358-bffbd05b3390?w=500&q=80",
  },
  {
    id: 17,
    name: "Vintage Turntable",
    price: "$299",
    category: "Cool Objects",
    style: "Classic",
    image: "https://images.unsplash.com/photo-1698074890098-63d01b33ccfd?w=500&q=80",
  },
  {
    id: 18,
    name: "Abstract Wall Clock",
    price: "$89",
    category: "Cool Objects",
    style: "Artistic",
    image: "https://images.unsplash.com/photo-1764930680939-bfed8542e40c?w=500&q=80",
  },
];

const categories = ["All", "Lamps", "Plants", "Letters", "Cool Objects"];

export function ShopPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All"
  );
  const { addItem } = useCart();

  const handleAddToCart = (product: typeof allProducts[0]) => {
    addItem({
      id: `product-${product.id}`,
      name: product.name,
      price: parseFloat(product.price.replace("$", "")),
      image: product.image,
      category: product.category,
    });
    toast.success("Added to cart", {
      description: `${product.name} has been added to your cart`,
    });
  };

  const filteredProducts =
    activeCategory === "All"
      ? allProducts
      : allProducts.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Header */}
      <section className="px-6 md:px-12 lg:px-16 pb-8">
        <p
          className="text-[#c67a3c] tracking-[0.25em] mb-2"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          THE COLLECTION
        </p>
        <h1
          className="text-[#2c2418] mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3.2rem)",
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          Complete <em>Your Space</em>
        </h1>
        <p
          className="text-[#5a4d3d] max-w-lg"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.7, fontWeight: 400 }}
        >
          Lamps, planters, custom letters and unique objects — everything you need
          for a mid-century modern home.
        </p>
      </section>

      {/* Filters */}
      <section className="px-6 md:px-12 lg:px-16 pb-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-[#8a7d6b]" />
            <span
              className="text-[#8a7d6b] tracking-[0.15em]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              FILTER BY CATEGORY
            </span>
          </div>
          <span
            className="text-[#8a7d6b]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 400 }}
          >
            {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
          </span>
        </div>

        <div className="flex gap-2 md:gap-3 overflow-x-auto pb-2 md:flex-wrap md:overflow-visible" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 md:px-5 py-2 md:py-2.5 rounded-full border transition-all ${
                activeCategory === cat
                  ? "bg-[#2c2418] text-[#f2ebe3] border-[#2c2418]"
                  : "border-[#2c241825] text-[#2c2418] hover:border-[#c67a3c] hover:text-[#c67a3c]"
              }`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.08em" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Products Grid */}
      <section className="px-6 md:px-12 lg:px-16 pb-16 md:pb-24">
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
          {filteredProducts.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden aspect-square relative bg-[#e8ddd1] mb-3 md:mb-4">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  onClick={() => handleAddToCart(product)}
                  aria-label={`Add ${product.name} to cart`}
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-[#f2ebe3]/90 text-[#2c2418] flex items-center justify-center transition-all hover:bg-[#c67a3c] hover:text-white md:opacity-0 md:group-hover:opacity-100"
                >
                  <ShoppingBag size={16} />
                </button>
                <div
                  className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#f2ebe3]/90"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", letterSpacing: "0.1em", fontWeight: 500 }}
                >
                  {product.category.toUpperCase()}
                </div>
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3
                    className="text-[#2c2418] mb-0.5 group-hover:text-[#c67a3c] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 500 }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 400 }}
                  >
                    {product.style}
                  </p>
                </div>
                <span
                  className="text-[#c67a3c] shrink-0"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
                >
                  {product.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p
              className="text-[#8a7d6b]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 400 }}
            >
              No products found in this category
            </p>
          </div>
        )}
      </section>
    </>
  );
}
