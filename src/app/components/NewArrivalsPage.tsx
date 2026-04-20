import { useState } from "react";
import { ShoppingCart, Sparkles, TrendingUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

const newProducts = [
  {
    id: "new-1",
    name: "Atomic Starburst Clock",
    price: 189,
    image: "https://images.unsplash.com/photo-1509043759401-136742328bb3?w=600&q=80",
    category: "Cool Objects",
    badge: "NEW",
    description: "Iconic mid-century wall clock with brass starburst design",
  },
  {
    id: "new-2",
    name: "Sculptural Ceramic Vase Set",
    price: 145,
    image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80",
    category: "Plants",
    badge: "NEW",
    description: "Hand-crafted terracotta vases in organic shapes",
  },
  {
    id: "new-3",
    name: "Walnut Tripod Floor Lamp",
    price: 299,
    image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80",
    category: "Lamps",
    badge: "NEW",
    description: "Solid walnut legs with brass accents and linen shade",
  },
  {
    id: "new-4",
    name: "Geometric Wall Planter",
    price: 78,
    image: "https://images.unsplash.com/photo-1501004318641-b39e6451bec6?w=600&q=80",
    category: "Plants",
    badge: "NEW",
    description: "Powder-coated steel in terracotta finish",
  },
  {
    id: "new-5",
    name: "Retro Record Player",
    price: 425,
    image: "https://images.unsplash.com/photo-1603048588665-791ca8aea617?w=600&q=80",
    category: "Cool Objects",
    badge: "NEW",
    description: "Bluetooth-enabled turntable with authentic vintage styling",
  },
  {
    id: "new-6",
    name: "Mushroom Table Lamp",
    price: 165,
    image: "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?w=600&q=80",
    category: "Lamps",
    badge: "NEW",
    description: "Opal glass shade with warm ambient lighting",
  },
  {
    id: "new-7",
    name: "Monstera Statement Plant",
    price: 95,
    image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=600&q=80",
    category: "Plants",
    badge: "NEW",
    description: "Large potted Monstera in ceramic planter",
  },
  {
    id: "new-8",
    name: "Brass Bar Cart",
    price: 389,
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=600&q=80",
    category: "Cool Objects",
    badge: "NEW",
    description: "Two-tier rolling cart with smoked glass shelves",
  },
  {
    id: "new-9",
    name: "Arc Floor Lamp - Gold",
    price: 449,
    image: "https://images.unsplash.com/photo-1550985616-10810253b84d?w=600&q=80",
    category: "Lamps",
    badge: "NEW",
    description: "Adjustable arc with marble base",
  },
];

export function NewArrivalsPage() {
  const { addItem } = useCart();
  const [filter, setFilter] = useState<string>("all");

  const filteredProducts =
    filter === "all" ? newProducts : newProducts.filter((p) => p.category === filter);

  const handleAddToCart = (product: typeof newProducts[0]) => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    toast.success("Added to cart", {
      description: `${product.name} has been added to your cart`,
    });
  };

  return (
    <div className="min-h-screen bg-[#f2ebe3]">
      {/* Hero Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pt-12 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-[#c67a3c]/10">
                <Sparkles size={14} className="text-[#c67a3c]" />
                <span
                  className="text-[#c67a3c]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "11px",
                    fontWeight: 500,
                    letterSpacing: "0.1em",
                  }}
                >
                  JUST ARRIVED
                </span>
              </div>
              <h1
                className="text-[#2c2418] mb-5"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(38px, 5vw, 58px)",
                  fontWeight: 500,
                  fontStyle: "italic",
                  lineHeight: 1.1,
                }}
              >
                Fresh Finds for Your Space
              </h1>
              <p
                className="text-[#8a7d6b] mb-6"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "16px",
                  fontWeight: 400,
                  lineHeight: 1.7,
                }}
              >
                Discover our latest collection of mid-century treasures. Each piece has been
                carefully selected to bring timeless elegance and warmth to your home.
              </p>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-full bg-[#c67a3c]/10 flex items-center justify-center">
                    <TrendingUp size={18} className="text-[#c67a3c]" />
                  </div>
                  <div>
                    <span
                      className="block text-[#2c2418]"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "18px",
                        fontWeight: 600,
                      }}
                    >
                      {newProducts.length}
                    </span>
                    <span
                      className="block text-[#8a7d6b]"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "11px",
                        fontWeight: 400,
                      }}
                    >
                      New items
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-6 -right-6 w-40 h-40 bg-[#c67a3c] rounded-full opacity-15" />
              <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-[#2c2418] rounded-full opacity-10" />
              <div className="relative rounded-3xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1694168894791-6a4668b5b765?w=800&q=80"
                  alt="New arrivals"
                  className="w-full h-[450px] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-3">
            {["all", "Lamps", "Plants", "Cool Objects"].map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full border-2 transition-all ${
                  filter === cat
                    ? "border-[#c67a3c] bg-[#c67a3c] text-white"
                    : "border-[#2c241820] text-[#2c2418] hover:border-[#c67a3c]"
                }`}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                }}
              >
                {cat === "all" ? "ALL ITEMS" : cat.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#2c241810] hover:border-[#c67a3c] transition-all hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span
                      className="px-3 py-1 rounded-full bg-[#c67a3c] text-white"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "10px",
                        fontWeight: 600,
                        letterSpacing: "0.1em",
                      }}
                    >
                      {product.badge}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <span
                    className="text-[#c67a3c] block mb-2"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "10px",
                      fontWeight: 500,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {product.category.toUpperCase()}
                  </span>
                  <h3
                    className="text-[#2c2418] mb-2"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "20px",
                      fontWeight: 500,
                      lineHeight: 1.3,
                    }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-[#8a7d6b] mb-4"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      fontWeight: 400,
                      lineHeight: 1.5,
                    }}
                  >
                    {product.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[#2c2418]"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "24px",
                        fontWeight: 500,
                      }}
                    >
                      ${product.price}
                    </span>
                    <button
                      onClick={() => handleAddToCart(product)}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#2c2418] text-white hover:bg-[#c67a3c] transition-colors"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "11px",
                        fontWeight: 500,
                        letterSpacing: "0.05em",
                      }}
                    >
                      <ShoppingCart size={14} />
                      ADD
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
