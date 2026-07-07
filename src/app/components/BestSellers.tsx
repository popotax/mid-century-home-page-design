import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    id: 1,
    name: "Arco Pendant",
    category: "Lamps",
    price: "$289",
    to: "/lamps",
    image:
      "https://images.unsplash.com/photo-1758192261282-23491648a886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwcGVuZGFudCUyMGxhbXAlMjBvcmFuZ2V8ZW58MXx8fHwxNzczNTk3NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Custom Letters",
    category: "Letters",
    price: "From $8",
    to: "/letters",
    image:
      "https://images.unsplash.com/photo-1585265188760-d9f87fe9f469?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjBsZXR0ZXJzJTIwZGVjb3JhdGl2ZSUyMHR5cG9ncmFwaHklMjBob21lfGVufDF8fHx8MTc3MzY5MDUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Terracotta Planter",
    category: "Plants",
    price: "$45",
    to: "/plants",
    image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&q=80",
  },
  {
    id: 4,
    name: "Geometric Mirror",
    category: "Cool Objects",
    price: "$179",
    to: "/shop?category=Cool Objects",
    image: "https://images.unsplash.com/photo-1760047578358-bffbd05b3390?w=800&q=80",
  },
];

export function BestSellers() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -260 : 260;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="px-6 md:px-12 lg:px-16 py-12 md:py-16">
      {/* Header */}
      <div className="flex items-end justify-between mb-8 md:mb-12 gap-4">
        <div>
          <p
            className="text-[#c67a3c] tracking-[0.25em] mb-2"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
          >
            CURATED PICKS
          </p>
          <h2
            className="text-[#2c2418]"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.6rem, 3.5vw, 3rem)",
              fontWeight: 400,
              lineHeight: 1.1,
            }}
          >
            Best <em>Sellers</em>
          </h2>
        </div>

        {/* Mobile scroll arrows */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            onClick={() => scroll("left")}
            className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center active:bg-[#2c2418] active:text-[#f2ebe3] transition-colors"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            onClick={() => scroll("right")}
            className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center active:bg-[#2c2418] active:text-[#f2ebe3] transition-colors"
          >
            <ChevronRight size={16} />
          </button>
        </div>

        {/* Desktop link */}
        <Link
          to="/shop"
          className="hidden md:inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1 hover:text-[#c67a3c] hover:border-[#c67a3c] transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          SHOP ALL
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Mobile: horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory md:hidden scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {products.map((product) => (
          <Link key={product.id} to={product.to} className="snap-start shrink-0 w-[220px] cursor-pointer block">
            <div className="rounded-2xl overflow-hidden aspect-square relative bg-[#e8ddd1] mb-3">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
            </div>
            <h3
              className="text-[#2c2418] mb-0.5"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 500 }}
            >
              {product.name}
            </h3>
            <div className="flex items-center justify-between">
              <p
                className="text-[#8a7d6b]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 400 }}
              >
                {product.category}
              </p>
              <span
                className="text-[#c67a3c]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
              >
                {product.price}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <Link key={product.id} to={product.to} className="group cursor-pointer block">
            <div className="rounded-2xl overflow-hidden aspect-square relative bg-[#e8ddd1] mb-4">
              <ImageWithFallback
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h3
                  className="text-[#2c2418] mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 500 }}
                >
                  {product.name}
                </h3>
                <p
                  className="text-[#8a7d6b]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                >
                  {product.category}
                </p>
              </div>
              <span
                className="text-[#c67a3c]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", fontWeight: 500 }}
              >
                {product.price}
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Mobile: shop all link */}
      <div className="mt-5 md:hidden">
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          SHOP ALL
          <ArrowRight size={14} />
        </Link>
      </div>
    </section>
  );
}
