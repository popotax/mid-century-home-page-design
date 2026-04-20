import { useState, useRef } from "react";
import { Link } from "react-router";
import { ArrowRight, ShoppingBag, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const lamps = [
  {
    id: 1,
    name: "Arco Pendant",
    style: "Pendant Lamp",
    price: "$289",
    image:
      "https://images.unsplash.com/photo-1758192261282-23491648a886?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwcGVuZGFudCUyMGxhbXAlMjBvcmFuZ2V8ZW58MXx8fHwxNzczNTk3NDY1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 2,
    name: "Oslo Desk Lamp",
    style: "Task Lamp",
    price: "$195",
    image:
      "https://images.unsplash.com/photo-1743300873240-7c17e2f2fef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwZGVzayUyMGxhbXAlMjBicmFzc3xlbnwxfHx8fDE3NzM1OTc0NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 3,
    name: "Nora Floor Lamp",
    style: "Floor Lamp",
    price: "$425",
    image:
      "https://images.unsplash.com/photo-1685414639893-eea959b892e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwZmxvb3IlMjBsYW1wJTIwdHJpcG9kfGVufDF8fHx8MTc3MzU5NzQ2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 4,
    name: "Milo Table Lamp",
    style: "Table Lamp",
    price: "$165",
    image:
      "https://images.unsplash.com/photo-1763525398198-d154a309f356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwdGFibGUlMjBsYW1wJTIwY2VyYW1pY3xlbnwxfHx8fDE3NzM1OTc0NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 5,
    name: "Brass Wall Sconce",
    style: "Wall Lamp",
    price: "$135",
    image:
      "https://images.unsplash.com/photo-1643376451524-4715c043be40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwd2FsbCUyMHNjb25jZSUyMGJyYXNzJTIwbGlnaHR8ZW58MXx8fHwxNzczNTk3NDY2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    id: 6,
    name: "Sputnik Chandelier",
    style: "Chandelier",
    price: "$589",
    image:
      "https://images.unsplash.com/photo-1765282947675-2dd83fb46ebd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcHV0bmlrJTIwY2hhbmRlbGllciUyMG1pZCUyMGNlbnR1cnl8ZW58MXx8fHwxNzczNTk3NDY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
];

export function LampsSection() {
  const [showAll, setShowAll] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Mobile: show first 2, then rest on expand. Or use horizontal scroll.
  const mobileLamps = showAll ? lamps : lamps.slice(0, 2);

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      const amount = dir === "left" ? -280 : 280;
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <section className="px-6 md:px-12 lg:px-16 py-12 md:py-16" id="lamps">
      {/* Header */}
      <div className="flex items-end justify-between mb-8 md:mb-12 gap-4">
        <div>
          <p
            className="text-[#c67a3c] tracking-[0.25em] mb-2"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
          >
            LIGHTING COLLECTION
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
            Iconic Lamps for
            <br />
            Every Space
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
          to="/lamps"
          className="hidden md:inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1 hover:text-[#c67a3c] hover:border-[#c67a3c] transition-colors"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          VIEW ALL LIGHTING
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Mobile: horizontal scroll carousel */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory md:hidden"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
      >
        {lamps.map((lamp) => (
          <div key={lamp.id} className="snap-start shrink-0 w-[240px] cursor-pointer">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-[#e8ddd1] mb-3">
              <ImageWithFallback
                src={lamp.image}
                alt={lamp.name}
                className="w-full h-full object-cover"
              />
              {/* Type badge */}
              <div
                className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#f2ebe3]/90"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", letterSpacing: "0.1em", fontWeight: 500 }}
              >
                {lamp.style.toUpperCase()}
              </div>
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h3
                  className="text-[#2c2418] mb-0.5"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 500 }}
                >
                  {lamp.name}
                </h3>
                <p
                  className="text-[#8a7d6b]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 400 }}
                >
                  {lamp.style}
                </p>
              </div>
              <span
                className="text-[#c67a3c]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
              >
                {lamp.price}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: view all link */}
      <div className="mt-4 md:hidden">
        <Link
          to="/lamps"
          className="inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          VIEW ALL LIGHTING
          <ArrowRight size={14} />
        </Link>
      </div>

      {/* Desktop: full grid */}
      <div className="hidden md:grid grid-cols-2 lg:grid-cols-3 gap-6">
        {lamps.map((lamp) => (
          <div key={lamp.id} className="group cursor-pointer">
            <div className="rounded-2xl overflow-hidden aspect-[4/5] relative bg-[#e8ddd1] mb-4">
              <ImageWithFallback
                src={lamp.image}
                alt={lamp.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Quick add button */}
              <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f2ebe3]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#c67a3c] hover:text-white">
                <ShoppingBag size={16} />
              </button>
              {/* Type badge */}
              <div
                className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#f2ebe3]/90"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 500 }}
              >
                {lamp.style.toUpperCase()}
              </div>
            </div>
            <div className="flex items-start justify-between">
              <div>
                <h3
                  className="text-[#2c2418] mb-1"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 500 }}
                >
                  {lamp.name}
                </h3>
                <p
                  className="text-[#8a7d6b]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                >
                  {lamp.style}
                </p>
              </div>
              <span
                className="text-[#c67a3c]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", fontWeight: 500 }}
              >
                {lamp.price}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}