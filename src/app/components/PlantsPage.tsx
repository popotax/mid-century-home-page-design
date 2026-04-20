import { useState, useRef } from "react";
import { ShoppingBag, Filter, ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

const heroImg =
  "https://images.unsplash.com/photo-1626965556114-27c91c051269?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwaW5kb29yJTIwcGxhbnRzJTIwbGl2aW5nJTIwcm9vbXxlbnwxfHx8fDE3NzM2OTE0NjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const categories = ["All", "Planters", "Stands", "Shelves", "Hanging", "Pots"];

const allPlantItems = [
  {
    id: 1,
    name: "Terracotta Planter",
    style: "Planters",
    price: "$45",
    image:
      "https://images.unsplash.com/photo-1643233963072-b38c7ff3e512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwY2VyYW1pYyUyMHBsYW50ZXIlMjB0ZXJyYWNvdHRhJTIwd2FybXxlbnwxfHx8fDE3NzM2OTE0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "Best Seller",
  },
  {
    id: 2,
    name: "Brass Tripod Stand",
    style: "Stands",
    price: "$125",
    image:
      "https://images.unsplash.com/photo-1699330227262-5aa35b37e3bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwYnJhc3MlMjBwbGFudCUyMHN0YW5kJTIwdHJpcG9kJTIwcmV0cm98ZW58MXx8fHwxNzczNjkxNDU5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Walnut Plant Shelf",
    style: "Shelves",
    price: "$185",
    image:
      "https://images.unsplash.com/photo-1708464679987-db85ae0f60d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwd29vZGVuJTIwcGxhbnQlMjBzaGVsZiUyMGludGVyaW9yfGVufDF8fHx8MTc3MzY5MTQ2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "New Arrival",
  },
  {
    id: 4,
    name: "Macramé Hanger",
    style: "Hanging",
    price: "$35",
    image:
      "https://images.unsplash.com/photo-1714859100403-9ce3d12bdac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5naW5nJTIwbWFjcmFtZSUyMHBsYW50ZXIlMjBib2hvJTIwdmludGFnZXxlbnwxfHx8fDE3NzM2OTE0NjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    name: "Ceramic Pot Set",
    style: "Pots",
    price: "$68",
    image:
      "https://images.unsplash.com/photo-1740478949621-b30767fea89e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJhbWljJTIwcG90dGVyeSUyMHBsYW50ZXIlMjBiZWlnZSUyMG1pbmltYWxpc3R8ZW58MXx8fHwxNzczNjkxNDYxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    name: "Wall Mounted Shelf",
    style: "Shelves",
    price: "$95",
    image:
      "https://images.unsplash.com/photo-1573584355722-20b870da775f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwd2FsbCUyMG1vdW50ZWQlMjBwbGFudCUyMHNoZWxmfGVufDF8fHx8MTc3MzY5MTQ2MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "Iconic",
  },
  {
    id: 7,
    name: "Terra Collection",
    style: "Pots",
    price: "$52",
    image:
      "https://images.unsplash.com/photo-1758187248411-0851bc2285ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwdGVycmFjb3R0YSUyMHBvdCUyMHBsYW50ZXIlMjBjb2xsZWN0aW9ufGVufDF8fHx8MTc3MzY5MTQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 8,
    name: "Oak Plant Stand",
    style: "Stands",
    price: "$145",
    image:
      "https://images.unsplash.com/photo-1747642547030-c9f73b27ff2c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBwbGFudCUyMHN0YW5kJTIwbGVncyUyMG1vZGVybnxlbnwxfHx8fDE3NzM2OTE0NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    tag: "New Arrival",
  },
  {
    id: 9,
    name: "Stoneware Planter",
    style: "Planters",
    price: "$58",
    image:
      "https://images.unsplash.com/photo-1643233963072-b38c7ff3e512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwY2VyYW1pYyUyMHBsYW50ZXIlMjB0ZXJyYWNvdHRhJTIwd2FybXxlbnwxfHx8fDE3NzM2OTE0NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function PlantsPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const scrollRef = useRef<HTMLDivElement>(null);
  const { addItem } = useCart();

  const filtered =
    activeFilter === "All"
      ? allPlantItems
      : allPlantItems.filter((item) => item.style === activeFilter);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: dir === "left" ? -200 : 200, behavior: "smooth" });
    }
  };

  const handleAddToCart = (item: typeof allPlantItems[0]) => {
    addItem({
      id: `plant-${item.id}`,
      name: item.name,
      price: parseFloat(item.price.replace("$", "")),
      image: item.image,
      category: item.style,
    });
    toast.success("Added to cart", {
      description: `${item.name} has been added to your cart`,
    });
  };

  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 pb-10">
        {/* Mobile */}
        <div className="block md:hidden relative rounded-[1.5rem] overflow-hidden aspect-[3/4] max-h-[400px] mb-6">
          <ImageWithFallback src={heroImg} alt="Plant accessories collection" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-2"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              PLANT ACCESSORIES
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
              Green Living,
              <br />
              Mid-Century Style
            </h1>
            <p
              className="text-white/75"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.5, fontWeight: 400 }}
            >
              Curated planters, stands, and shelves that elevate your space.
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
              PLANT ACCESSORIES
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
              Green Living,
              <br />
              Mid-Century Style
            </h1>
            <p
              className="text-[#5a4d3d] max-w-md"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.7, fontWeight: 400 }}
            >
              From handcrafted ceramic planters to elegant wooden stands — discover our complete collection of plant accessories that blend form with function.
            </p>
            <div className="flex items-center gap-4 mt-6">
              <span
                className="text-[#8a7d6b]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "40px", fontWeight: 300 }}
              >
                {allPlantItems.length}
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
              <ImageWithFallback src={heroImg} alt="Plant accessories collection" className="w-full h-full object-cover" />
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
            {filtered.length} {filtered.length === 1 ? "item" : "items"}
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

      {/* Plant Items Grid */}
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
            {filtered.map((item) => (
              <div key={item.id} className="snap-start shrink-0 w-[220px] cursor-pointer">
                <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-[#e8ddd1] mb-3">
                  <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  {item.tag && (
                    <div
                      className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#c67a3c] text-white"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", letterSpacing: "0.1em", fontWeight: 600 }}
                    >
                      {item.tag.toUpperCase()}
                    </div>
                  )}
                </div>
                <div className="flex items-start justify-between">
                  <div>
                    <h3
                      className="text-[#2c2418] mb-0.5"
                      style={{ fontFamily: "'Playfair Display', serif", fontSize: "14px", fontWeight: 500 }}
                    >
                      {item.name}
                    </h3>
                    <p
                      className="text-[#8a7d6b]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
                    >
                      {item.style}
                    </p>
                  </div>
                  <span
                    className="text-[#c67a3c]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                  >
                    {item.price}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Desktop: grid */}
        <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-[#e8ddd1] mb-4">
                <ImageWithFallback
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f2ebe3]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c67a3c] hover:text-white" onClick={() => handleAddToCart(item)}>
                  <ShoppingBag size={16} />
                </button>
                {item.tag && (
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#c67a3c] text-white"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 600 }}
                  >
                    {item.tag.toUpperCase()}
                  </div>
                )}
                <div
                  className="absolute bottom-4 left-4 px-3 py-1 rounded-full bg-[#f2ebe3]/90"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 500 }}
                >
                  {item.style.toUpperCase()}
                </div>
              </div>
              <div className="flex items-start justify-between">
                <div>
                  <h3
                    className="text-[#2c2418] mb-1 group-hover:text-[#c67a3c] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 500 }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    {item.style}
                  </p>
                </div>
                <span
                  className="text-[#c67a3c]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", fontWeight: 500 }}
                >
                  {item.price}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p
              className="text-[#8a7d6b]"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontStyle: "italic" }}
            >
              No items found in this category
            </p>
            <button
              onClick={() => setActiveFilter("All")}
              className="mt-4 inline-flex items-center gap-2 text-[#c67a3c] hover:underline"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
            >
              View all items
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
              CUSTOM DESIGNS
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
              Looking for a
              <br className="hidden md:block" />
              {" "}Specific Style?
            </h2>
            <p
              className="text-[#f2ebe3]/60 max-w-md mb-6 mx-auto md:mx-0"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.7, fontWeight: 400 }}
            >
              Our artisans can create custom planters, stands, and shelves tailored to your space and aesthetic. Share your vision with us.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-3 border border-[#f2ebe3]/40 rounded-full px-6 py-2.5 text-[#f2ebe3] hover:bg-[#f2ebe3] hover:text-[#2c2418] transition-all"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", letterSpacing: "0.15em", fontWeight: 500 }}
            >
              START YOUR PROJECT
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