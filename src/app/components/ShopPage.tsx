import { useState } from "react";
import { Link, useSearchParams } from "react-router";
import { ShoppingBag, Filter } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { products, formatPrice, Product } from "../data/products";
import { toast } from "sonner";

const categories = ["All", "Lamps", "Plants", "Letters", "Cool Objects"];

export function ShopPage() {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get("category");
  const [activeCategory, setActiveCategory] = useState(
    initialCategory && categories.includes(initialCategory) ? initialCategory : "All"
  );
  const { addItem } = useCart();

  const handleAddToCart = (product: Product) => {
    addItem({
      id: `product-${product.id}`,
      name: product.name,
      price: product.price,
      image: product.image,
      category: product.category,
    });
    toast.success("Added to cart", {
      description: `${product.name} has been added to your cart`,
    });
  };

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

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
            <Link key={product.id} to={`/product/${product.id}`} className="group cursor-pointer block">
              <div className="rounded-2xl overflow-hidden aspect-square relative bg-[#e8ddd1] mb-3 md:mb-4">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleAddToCart(product);
                  }}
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
                  {formatPrice(product.price)}
                </span>
              </div>
            </Link>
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
