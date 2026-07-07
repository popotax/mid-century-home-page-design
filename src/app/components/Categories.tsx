import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const categories = [
  {
    name: "LETTERS",
    desc: "Custom 3D typography",
    to: "/letters",
    image:
      "https://images.unsplash.com/photo-1770374385039-9a2df478ac27?w=800&q=80",
  },
  {
    name: "LAMPS",
    desc: "Iconic mid-century lighting",
    to: "/lamps",
    image:
      "https://images.unsplash.com/photo-1743300873240-7c17e2f2fef5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwZGVzayUyMGxhbXAlMjBicmFzc3xlbnwxfHx8fDE3NzM1OTc0NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  },
  {
    name: "PLANTS",
    desc: "Indoor greenery & planters",
    to: "/plants",
    image:
      "https://images.unsplash.com/photo-1611866734967-a59d38e03766?w=800&q=80",
  },
  {
    name: "COOL OBJECTS",
    desc: "Unique accessories",
    to: "/shop?category=Cool Objects",
    image:
      "https://images.unsplash.com/photo-1766431098696-b2469c9ff337?w=800&q=80",
  },
];

export function Categories() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-6">
      {/* Mobile: compact list with small thumbnails */}
      <div className="block md:hidden">
        <p
          className="text-[#2c2418] tracking-[0.2em] mb-5"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          SHOP BY CATEGORY
        </p>
        <div className="flex flex-col gap-3">
          {categories.map((cat) => (
            <Link
              key={cat.name}
              to={cat.to}
              className="flex items-center gap-4 py-3 border-b border-[#2c241815] group"
            >
              <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0">
                <ImageWithFallback
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <span
                  className="text-[#2c2418] tracking-[0.1em] group-hover:text-[#c67a3c] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                >
                  {cat.name}
                </span>
                <p
                  className="text-[#8a7d6b] mt-0.5"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 400 }}
                >
                  {cat.desc}
                </p>
              </div>
              <ArrowRight size={16} className="text-[#8a7d6b] group-hover:text-[#c67a3c] transition-colors" />
            </Link>
          ))}
        </div>
      </div>

      {/* Desktop: 4 cards filling full width */}
      <div className="hidden md:flex flex-row gap-5">
        {categories.map((cat) => (
          <Link key={cat.name} to={cat.to} className="flex-1 group cursor-pointer">
            <div className="rounded-2xl overflow-hidden aspect-[3/4] relative">
              <ImageWithFallback
                src={cat.image}
                alt={cat.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              {/* Overlay label */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-black/50 to-transparent">
                <div className="flex items-center justify-between">
                  <div>
                    <span
                      className="text-white tracking-[0.12em] block"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                    >
                      {cat.name}
                    </span>
                    <span
                      className="text-white/70"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
                    >
                      {cat.desc}
                    </span>
                  </div>
                  <ArrowRight size={18} className="text-white shrink-0" />
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
