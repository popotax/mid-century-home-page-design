import { useState } from "react";
import { ShoppingBag, ChevronLeft, ChevronRight, Filter } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

// Inspirational images for carousel
const inspirationImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=80",
    title: "Mid-Century Living Room",
    description: "Complete your space with our curated collection",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=1200&q=80",
    title: "Modern Workspace",
    description: "Illuminate and personalize your corner",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1200&q=80",
    title: "Botanical Corner",
    description: "Bring nature indoors with style",
  },
];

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
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeCategory, setActiveCategory] = useState("All");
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

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % inspirationImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + inspirationImages.length) % inspirationImages.length
    );
  };

  return (
    <div className="min-h-screen bg-[#f2ebe3]">
      {/* Hero Carousel */}
      <section className="w-full px-6 md:px-12 lg:px-20 pt-12 pb-16 md:pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h1
              className="text-[#2c2418] mb-3"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(36px, 5vw, 56px)",
                fontWeight: 500,
                fontStyle: "italic",
                lineHeight: 1.1,
              }}
            >
              Complete Your Space
            </h1>
            <p
              className="text-[#8a7d6b] max-w-2xl mx-auto"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "15px",
                fontWeight: 400,
                lineHeight: 1.6,
              }}
            >
              Discover how our curated collection of lamps, planters, and decorative letters
              come together to create the perfect mid-century modern aesthetic
            </p>
          </div>

          {/* Carousel */}
          <div className="relative w-full max-w-5xl mx-auto">
            <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden">
              {inspirationImages.map((img, idx) => (
                <div
                  key={img.id}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    idx === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <ImageWithFallback
                    src={img.url}
                    alt={img.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2c2418]/70 via-[#2c2418]/20 to-transparent" />
                  <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 text-white max-w-lg">
                    <h3
                      className="mb-2"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "clamp(24px, 3vw, 36px)",
                        fontWeight: 500,
                        fontStyle: "italic",
                      }}
                    >
                      {img.title}
                    </h3>
                    <p
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                        opacity: 0.95,
                      }}
                    >
                      {img.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
            >
              <ChevronLeft size={20} className="text-[#2c2418]" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-12 md:h-12 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center hover:bg-white transition-colors shadow-lg"
            >
              <ChevronRight size={20} className="text-[#2c2418]" />
            </button>

            {/* Dots */}
            <div className="flex items-center justify-center gap-2 mt-6">
              {inspirationImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  className={`h-2 rounded-full transition-all ${
                    idx === currentSlide
                      ? "w-8 bg-[#c67a3c]"
                      : "w-2 bg-[#2c241840]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
        <div className="max-w-7xl mx-auto">
          {/* Category Filters */}
          <div className="flex items-center justify-center gap-3 mb-12 flex-wrap">
            <div className="flex items-center gap-2 text-[#8a7d6b] mr-2">
              <Filter size={16} />
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                }}
              >
                FILTER
              </span>
            </div>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full border transition-all ${
                  activeCategory === cat
                    ? "bg-[#c67a3c] text-white border-[#c67a3c]"
                    : "bg-white text-[#2c2418] border-[#2c241825] hover:border-[#c67a3c]"
                }`}
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.05em",
                }}
              >
                {cat.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group bg-white rounded-2xl overflow-hidden border border-[#2c241810] hover:border-[#c67a3c] transition-all hover:shadow-lg"
              >
                <div className="relative aspect-square bg-[#e8ddd1] overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="absolute bottom-4 right-4 w-12 h-12 rounded-full bg-[#2c2418] text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-2 group-hover:translate-y-0 hover:bg-[#c67a3c] hover:scale-110"
                  >
                    <ShoppingBag size={18} />
                  </button>
                  <div className="absolute top-4 left-4">
                    <span
                      className="px-3 py-1 rounded-full bg-white/95 backdrop-blur-sm text-[#2c2418]"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "10px",
                        fontWeight: 500,
                        letterSpacing: "0.05em",
                      }}
                    >
                      {product.category.toUpperCase()}
                    </span>
                  </div>
                </div>
                <div className="p-5">
                  <h3
                    className="text-[#2c2418] mb-1"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "17px",
                      fontWeight: 500,
                    }}
                  >
                    {product.name}
                  </h3>
                  <p
                    className="text-[#8a7d6b] mb-3"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "12px",
                      fontWeight: 400,
                    }}
                  >
                    {product.style}
                  </p>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-[#c67a3c]"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "16px",
                        fontWeight: 600,
                      }}
                    >
                      {product.price}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p
                className="text-[#8a7d6b]"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 400,
                }}
              >
                No products found in this category
              </p>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="w-full px-6 md:px-12 lg:px-20 pb-20">
        <div className="max-w-7xl mx-auto">
          <div className="relative bg-[#c67a3c] rounded-3xl overflow-hidden p-10 md:p-16">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#2c2418] rounded-full opacity-5 transform translate-x-32 -translate-y-32" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white rounded-full opacity-10 transform -translate-x-24 translate-y-24" />
            <div className="relative z-10 text-center max-w-2xl mx-auto">
              <h2
                className="text-white mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontSize: "clamp(28px, 4vw, 42px)",
                  fontWeight: 500,
                  fontStyle: "italic",
                  lineHeight: 1.2,
                }}
              >
                Need Design Inspiration?
              </h2>
              <p
                className="text-white/90 mb-8"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "15px",
                  fontWeight: 400,
                  lineHeight: 1.6,
                }}
              >
                Explore our lookbook featuring curated combinations of lamps, plants, and letters
                to help you create the perfect mid-century modern space
              </p>
              <button
                className="bg-[#2c2418] text-[#f2ebe3] px-8 py-3 rounded-full hover:bg-[#3d3426] transition-colors"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "12px",
                  fontWeight: 500,
                  letterSpacing: "0.15em",
                }}
              >
                VIEW LOOKBOOK
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}