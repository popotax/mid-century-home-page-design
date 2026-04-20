import { useRef } from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const products = [
  {
    id: 1,
    name: "Eames Lounge Chair",
    category: "Seating",
    price: "$1,250",
    image:
      "https://images.unsplash.com/photo-1693904456872-af57325d0dbd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbG91bmdlJTIwY2hhaXIlMjBsZWF0aGVyfGVufDF8fHx8MTc3MzU5NzQ2N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Teak Sofa",
    category: "Living Room",
    price: "$2,100",
    image:
      "https://images.unsplash.com/photo-1693938379190-e10a17fcd489?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwc29mYSUyMHRlYWt8ZW58MXx8fHwxNzczNTk3NDY3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Ceramic Vase Set",
    category: "Decor",
    price: "$85",
    image:
      "https://images.unsplash.com/photo-1673436765927-2c94b9705f5b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwY2VyYW1pYyUyMHZhc2UlMjBwb3R0ZXJ5fGVufDF8fHx8MTc3MzU5NzQ2OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Brass Globe Pendant",
    category: "Lighting",
    price: "$345",
    image:
      "https://images.unsplash.com/photo-1765126832965-53bc1ab67cf9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBicmFzcyUyMGdsb2JlJTIwcGVuZGFudCUyMGxpZ2h0fGVufDF8fHx8MTc3MzU5NzQ3NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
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
              fontStyle: "italic",
              lineHeight: 1.1,
            }}
          >
            Best Sellers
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
        <a
          href="#"
          className="hidden md:inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1 hover:text-[#c67a3c] hover:border-[#c67a3c] transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          SHOP ALL
          <ArrowRight size={14} />
        </a>
      </div>

      {/* Mobile: horizontal scroll */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory md:hidden scrollbar-hide"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {products.map((product) => (
          <div key={product.id} className="snap-start shrink-0 w-[220px] cursor-pointer">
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
          </div>
        ))}
      </div>

      {/* Desktop: grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div key={product.id} className="group cursor-pointer">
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
          </div>
        ))}
      </div>

      {/* Mobile: shop all link */}
      <div className="mt-5 md:hidden">
        <a
          href="#"
          className="inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          SHOP ALL
          <ArrowRight size={14} />
        </a>
      </div>
    </section>
  );
}
