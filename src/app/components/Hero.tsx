import { ArrowRight } from "lucide-react";
import { Link } from "react-router";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const heroImg =
  "https://images.unsplash.com/photo-1678895223308-da40c609e39b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwbGl2aW5nJTIwcm9vbSUyMGludGVyaW9yfGVufDF8fHx8MTc3MzU5NzQ2M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

export function Hero() {
  return (
    <section className="px-6 md:px-12 lg:px-16 pb-8">
      {/* Mobile: image as compact banner with overlay text */}
      <div className="block md:hidden relative rounded-[1.5rem] overflow-hidden aspect-[3/4] max-h-[480px]">
        <ImageWithFallback
          src={heroImg}
          alt="Mid century modern living room"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <h1
            className="text-white mb-3"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "2.2rem",
              fontWeight: 400,
              lineHeight: 1.05,
            }}
          >
            <em>Timeless</em> Design,
            <br />
            Warm Spaces
          </h1>
          <p
            className="text-white/80 mb-5"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.6, fontWeight: 400 }}
          >
            Curated interiors inspired by clean lines,
            natural materials & iconic mid-century style.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-[#c67a3c] rounded-full px-6 py-2.5 text-white hover:bg-[#b06a2e] transition-all"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", letterSpacing: "0.15em", fontWeight: 500 }}
          >
            SHOP THE COLLECTION
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>

      {/* Desktop: original side-by-side layout */}
      <div className="hidden md:flex flex-row gap-8 lg:gap-12 items-stretch">
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center relative">
          {/* Decorative circle */}
          <div className="hidden lg:block absolute -left-20 top-1/2 -translate-y-1/2 w-40 h-40 rounded-full bg-[#c67a3c] opacity-90 -z-10" />

          <h1
            className="text-[#2c2418] mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
              fontWeight: 400,
              lineHeight: 1.05,
            }}
          >
            <em>Timeless</em> Design,
            <br />
            Warm Spaces
          </h1>

          <p
            className="text-[#5a4d3d] max-w-md mb-8"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.7, fontWeight: 400 }}
          >
            Curated interiors inspired by clean lines,
            <br />
            natural materials & iconic mid-century style.
          </p>

          <div className="flex items-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-3 bg-[#c67a3c] rounded-full px-7 py-3 w-fit text-white hover:bg-[#b06a2e] transition-all"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
            >
              SHOP THE COLLECTION
              <ArrowRight size={16} />
            </Link>
            <Link
              to="/letters"
              className="inline-flex items-center gap-3 border border-[#2c2418] rounded-full px-7 py-3 w-fit text-[#2c2418] hover:bg-[#2c2418] hover:text-[#f2ebe3] transition-all"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
            >
              CUSTOM LETTERS
            </Link>
          </div>
        </div>

        {/* Right Image */}
        <div className="flex-1 lg:flex-[1.2]">
          <div className="rounded-[2rem] overflow-hidden lg:h-[500px]">
            <ImageWithFallback
              src={heroImg}
              alt="Mid century modern living room"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
