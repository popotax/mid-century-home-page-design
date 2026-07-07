import { useState, useRef } from "react";
import { Link } from "react-router";
import { ShoppingBag, Filter, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { products, formatPrice, Product } from "../data/products";
import { toast } from "sonner";

const heroImg =
  "https://images.unsplash.com/photo-1561654999-1cf1be7d430a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwcGVuZGFudCUyMGxhbXAlMjB3YXJtJTIbGlnaHQlMjBpbnRlcmlvcnxlbnwxfHx8fDE3NzM2NzAyMDl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const categories = ["All", "Pendant", "Floor", "Table", "Desk", "Wall", "Chandelier"];

const allLamps = products.filter((p) => p.category === "Lamps");

export function LampsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const filtered =
    activeFilter === "All"
      ? allLamps
      : allLamps.filter((l) => l.style === activeFilter);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
    }
  };

  const handleAddToCart = (lamp: Product) => {
    addItem({
      id: `product-${lamp.id}`,
      name: lamp.name,
      price: lamp.price,
      image: lamp.image,
      category: lamp.category,
    });
    toast.success("Added to cart", {
      description: `${lamp.name} has been added to your cart`,
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 pb-10">
        {/* Mobile */}
        <div className="block md:hidden relative rounded-[1.5rem] overflow-hidden aspect-[3/4] max-h-[400px] mb-6">
          <ImageWithFallback src={heroImg} alt="Lighting collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-2"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              LIGHTING COLLECTION
            </p>
            <h1
              className="text-white mb-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "2rem",
                fontWeight: 400,
                lineHeight: 1.1,
                fontStyle: "italic",
              }}
            >
              Lamps That
              <br />
              Define an Era
            </h1>
            <p
              className="text-white/75"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.5, fontWeight: 400 }}
            >
              Iconic mid-century lighting, curated for modern living.
            </p>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:flex flex-row gap-8 lg:gap-12 items-center">
          <div className="flex-1 flex flex-col justify-center">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-3"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
            >
              LIGHTING COLLECTION
            </p>
            <h1
              className="text-[#2c2418] mb-5"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(2.2rem, 4.5vw, 3.8rem)",
                fontWeight: 400,
                lineHeight: 1.08,
                fontStyle: "italic",
              }}
            >
              Lamps That
              <br />
              Define an Era
            </h1>
            <p
              className="text-[#5a4d3d] max-w-md"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.7, fontWeight: 400 }}
            >
              From the sculptural arc lamps of the 1950s to the warm glow of mushroom
              table lights — explore our full collection of iconic mid-century fixtures.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <span
                className="text-[#8a7d6b]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "40px", fontWeight: 300 }}
              >
                {allLamps.length}
              </span>
              <span
                className="text-[#8a7d6b] tracking-[0.15em]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
              >
                PIECES IN
                <br />
                COLLECTION
              </span>
            </div>
          </div>
          <div className="flex-1 lg:flex-[1.1]">
            <div className="rounded-[2rem] overflow-hidden lg:h-[440px]">
              <ImageWithFallback src={heroImg} alt="Lighting collection" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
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
              FILTER BY TYPE
            </span>
          </div>
          <span
            className="text-[#8a7d6b]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 400 }}
          >
            {filtered.length} {filtered.length === 1 ? "lamp" : "lamps"}
          </span>
        </div>

        {/* Mobile: scrollable pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 md:hidden" style={{ scrollbarWidth: "none" }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`shrink-0 px-4 py-2 rounded-full border transition-all ${
                activeFilter === cat
                  ? "bg-[#2c2418] text-[#f2ebe3] border-[#2c2418]"
                  : "border-[#2c241825] text-[#2c2418] hover:border-[#c67a3c] hover:text-[#c67a3c]"
              }`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.08em" }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Desktop: pill row */}
        <div className="hidden md:flex gap-3 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className={`px-5 py-2.5 rounded-full border transition-all ${
                activeFilter === cat
                  ? "bg-[#2c2418] text-[#f2ebe3] border-[#2c2418]"
                  : "border-[#2c241825] text-[#2c2418] hover:border-[#c67a3c] hover:text-[#c67a3c]"
              }`}
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.1em" }}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Lamp Grid */}
      <section className="px-6 md:px-12 lg:px-16 pb-12 md:pb-16">
        {/* Mobile: horizontal carousel */}
        <div className="md:hidden">
          <div className="flex items-center justify-end gap-2 mb-4">
            <button
              onClick={() => scroll("left")}
              className="w-8 h-8 rounded-full border border-[#2c241830] flex items-center justify-center active:bg-[#2c2418] active:text-[#f2ebe3] transition-colors"
            >
              <ChevronLeft size={14} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-8 h-8 rounded-full border border-[#2c241830] flex items-center justify-center active:bg-[#2c2418] active:text-[#f2ebe3] transition-colors"
            >
              <ChevronRight size={14} />
            </button>
          </div>
          <div
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory"
            style={{ scrollbarWidth: "none" }}
          >
            {filtered.map((lamp) => (
              <Link key={lamp.id} to={`/product/${lamp.id}`} className="snap-start shrink-0 w-[220px] cursor-pointer block">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-[#e8ddd1] mb-3">
                  <ImageWithFallback src={lamp.image} alt={lamp.name} className="w-full h-full object-cover" />
                  {lamp.tag && (
                    <div
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#c67a3c] text-white"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", letterSpacing: "0.1em", fontWeight: 600 }}
                    >
                      {lamp.tag.toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3
                      className="text-[#2c2418] mb-0.5"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontWeight: 500 }}
                    >
                      {lamp.name}
                    </h3>
                    <p
                      className="text-[#8a7d6b]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
                    >
                      {lamp.style} Lamp
                    </p>
                  </div>
                  <span
                    className="text-[#c67a3c]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                  >
                    {formatPrice(lamp.price)}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((lamp) => (
            <Link key={lamp.id} to={`/product/${lamp.id}`} className="group cursor-pointer block">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-[#e8ddd1] mb-4">
                <ImageWithFallback
                  src={lamp.image}
                  alt={lamp.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button aria-label={`Add ${lamp.name} to cart`} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f2ebe3]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c67a3c] hover:text-white" onClick={(e) => { e.preventDefault(); e.stopPropagation(); handleAddToCart(lamp); }}>
                  <ShoppingBag size={16} />
                </button>
                {lamp.tag && (
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#c67a3c] text-white"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 600 }}
                  >
                    {lamp.tag.toUpperCase()}
                  </div>
                )}
                <div
                  className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#f2ebe3]/90"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 500 }}
                >
                  {lamp.style.toUpperCase()}
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className="text-[#2c2418] mb-1 group-hover:text-[#c67a3c] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 500 }}
                  >
                    {lamp.name}
                  </h3>
                  <p
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    {lamp.style} Lamp
                  </p>
                </div>
                <span
                  className="text-[#c67a3c]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", fontWeight: 500 }}
                >
                  {formatPrice(lamp.price)}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p
              className="text-[#8a7d6b]"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontStyle: "italic" }}
            >
              No lamps found in this category
            </p>
            <button
              onClick={() => setActiveFilter("All")}
              className="mt-4 inline-flex items-center gap-2 text-[#c67a3c] hover:underline"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
            >
              View all lamps
              <ArrowRight size={14} />
            </button>
          </div>
        )}
      </section>

      {/* CTA Banner */}
      <section className="px-6 md:px-12 lg:px-16 pb-12 md:pb-16">
        <div className="bg-[#2c2418] rounded-2xl md:rounded-[2rem] p-8 md:p-12 lg:p-16 flex flex-col md:flex-row items-center gap-6 md:gap-12">
          <div className="flex-1 text-center md:text-left">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-3"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              CUSTOM LIGHTING
            </p>
            <h2
              className="text-[#f2ebe3] mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                fontWeight: 400,
                fontStyle: "italic",
                lineHeight: 1.15,
              }}
            >
              Can't Find the
              <br className="hidden md:block" />
              {" "}Perfect Lamp?
            </h2>
            <p
              className="text-[#f2ebe3]/60 max-w-md mb-6 mx-auto md:mx-0"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.7, fontWeight: 400 }}
            >
              Our artisans can craft bespoke lighting pieces inspired by the
              masters of mid-century design. Tell us your vision.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-3 border border-[#f2ebe3]/40 rounded-full px-6 py-2.5 text-[#f2ebe3] hover:bg-[#f2ebe3] hover:text-[#2c2418] transition-all"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", letterSpacing: "0.15em", fontWeight: 500 }}
            >
              GET IN TOUCH
              <ArrowRight size={14} />
            </a>
          </div>
          {/* Decorative circles */}
          <div className="hidden md:flex items-center gap-4 shrink-0">
            <div className="w-20 h-20 rounded-full border border-[#c67a3c]/30" />
            <div className="w-28 h-28 rounded-full border-2 border-[#c67a3c]/50" />
            <div className="w-16 h-16 rounded-full bg-[#c67a3c]/20" />
          </div>
        </div>
      </section>
    </>
  );
}