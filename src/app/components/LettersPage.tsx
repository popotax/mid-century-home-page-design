import { useState, useMemo } from "react";
import { ShoppingCart, Ruler, Type, Palette, Info, ChevronDown, ChevronUp } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

const wallImg =
  "https://images.unsplash.com/photo-1678225179685-b8ad3b6d7249?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwYmVpZ2UlMjB3YWxsJTIwc2hlbGYlMjBtaWQlMjBjZW50dXJ5JTIwaW50ZXJpb3J8ZW58MXx8fHwxNzczNjkwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const heroImg =
  "https://images.unsplash.com/photo-1585265188760-d9f87fe9f469?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMHByaW50ZWQlMjBsZXR0ZXJzJTIwZGVjb3JhdGl2ZSUyMHR5cG9ncmFwaHklMjBob21lfGVufDF8fHx8MTc3MzY5MDUxMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const fonts = [
  {
    id: "playfair",
    name: "Playfair Display",
    family: "'Playfair Display', serif",
    style: "Elegant Serif",
    description: "Inspired by the golden age of editorial design. Refined transitions and high contrast.",
    weight: 700,
  },
  {
    id: "josefin",
    name: "Josefin Sans",
    family: "'Josefin Sans', sans-serif",
    style: "Geometric Sans",
    description: "Clean geometric forms inspired by Scandinavian modernism and 1950s typography.",
    weight: 600,
  },
  {
    id: "baskerville",
    name: "Libre Baskerville",
    family: "'Libre Baskerville', serif",
    style: "Classic Serif",
    description: "A timeless typeface with roots in 18th-century craftsmanship, beloved in mid-century interiors.",
    weight: 700,
  },
];

const sizes = [
  { id: "S", label: "Small", height: "10 cm", pricePerLetter: 8, previewSize: 28 },
  { id: "M", label: "Medium", height: "15 cm", pricePerLetter: 14, previewSize: 42 },
  { id: "L", label: "Large", height: "20 cm", pricePerLetter: 22, previewSize: 58 },
  { id: "XL", label: "Extra Large", height: "30 cm", pricePerLetter: 35, previewSize: 76 },
];

const colors = [
  { id: "white", label: "Arctic White", hex: "#f5f0ea" },
  { id: "terracotta", label: "Terracotta", hex: "#c67a3c" },
  { id: "olive", label: "Olive Green", hex: "#6b7c51" },
  { id: "mustard", label: "Mustard", hex: "#d4a843" },
  { id: "charcoal", label: "Charcoal", hex: "#3a3a3a" },
  { id: "brown", label: "Walnut", hex: "#5c3d2e" },
];

export function LettersPage() {
  const [text, setText] = useState("HOME");
  const [selectedFont, setSelectedFont] = useState(fonts[0]);
  const [selectedSize, setSelectedSize] = useState(sizes[1]);
  const [selectedColor, setSelectedColor] = useState(colors[0]);
  const [showFaq, setShowFaq] = useState<number | null>(null);
  const { addItem } = useCart();

  const charCount = text.replace(/\s/g, "").length;
  const totalPrice = charCount * selectedSize.pricePerLetter;

  const handleAddToCart = () => {
    if (charCount === 0) return;
    
    addItem({
      id: `letters-${Date.now()}`,
      name: `"${text}" - ${selectedFont.name}`,
      price: totalPrice,
      image: wallImg,
      category: "Letters",
      details: `${selectedSize.label} (${selectedSize.height}), ${selectedColor.label}`,
    });
    
    toast.success("Added to cart", {
      description: `Your custom letters have been added to your cart`,
    });
  };

  const previewFontSize = useMemo(() => {
    const base = selectedSize.previewSize;
    // Scale down if too many characters
    if (text.length > 10) return Math.max(base * 0.5, 16);
    if (text.length > 6) return base * 0.7;
    return base;
  }, [text, selectedSize]);

  const faqs = [
    {
      q: "What material are the letters made of?",
      a: "Each letter is 3D printed in PLA+ premium filament, giving them a smooth matte finish with excellent durability. They're lightweight yet sturdy.",
    },
    {
      q: "How are they mounted on the wall?",
      a: "Each letter comes with adhesive strips and optional screw mounts. We include a paper template for perfect spacing.",
    },
    {
      q: "How long does production take?",
      a: "Standard production is 5-7 business days. Rush orders (2-3 days) are available for an additional 30% fee.",
    },
    {
      q: "Can I use special characters or numbers?",
      a: "Yes! Letters A-Z, numbers 0-9, and common symbols (&, !, ?, #, @, .) are all available in every font and size.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="px-6 md:px-12 lg:px-16 pb-10">
        {/* Mobile */}
        <div className="block md:hidden relative rounded-[1.5rem] overflow-hidden aspect-[3/4] max-h-[380px] mb-6">
          <ImageWithFallback src={heroImg} alt="3D printed letters" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-2"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              3D PRINTED LETTERS
            </p>
            <h1
              className="text-white mb-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "1.8rem",
                fontWeight: 400,
                lineHeight: 1.1,
                fontStyle: "italic",
              }}
            >
              Your Words,
              <br />
              On Your Wall
            </h1>
            <p
              className="text-white/75"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.5, fontWeight: 400 }}
            >
              Custom 3D-printed letters in mid-century typefaces.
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
              3D PRINTED LETTERS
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
              Your Words,
              <br />
              On Your Wall
            </h1>
            <p
              className="text-[#5a4d3d] max-w-md mb-6"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", lineHeight: 1.7, fontWeight: 400 }}
            >
              Choose a mid-century typeface, type your word, pick your size — and we'll
              3D-print each letter for you. Lightweight, elegant, and ready to mount.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#c67a3c]/10 flex items-center justify-center">
                  <Type size={14} className="text-[#c67a3c]" />
                </div>
                <span
                  className="text-[#5a4d3d]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
                >
                  3 Typefaces
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#c67a3c]/10 flex items-center justify-center">
                  <Ruler size={14} className="text-[#c67a3c]" />
                </div>
                <span
                  className="text-[#5a4d3d]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
                >
                  4 Sizes
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-[#c67a3c]/10 flex items-center justify-center">
                  <Palette size={14} className="text-[#c67a3c]" />
                </div>
                <span
                  className="text-[#5a4d3d]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
                >
                  6 Colors
                </span>
              </div>
            </div>
          </div>
          <div className="flex-1 lg:flex-[0.9]">
            <div className="rounded-[2rem] overflow-hidden lg:h-[400px]">
              <ImageWithFallback src={heroImg} alt="3D printed letters" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="px-6 md:px-12 lg:px-16 py-2">
        <div className="border-t border-[#2c241810]" />
      </div>

      {/* Configurator */}
      <section className="px-6 md:px-12 lg:px-16 py-10 md:py-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          {/* Left: Controls */}
          <div className="lg:flex-1 flex flex-col gap-8">
            {/* Step 1: Font */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full bg-[#2c2418] text-[#f2ebe3] flex items-center justify-center"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
                >
                  1
                </span>
                <h3
                  className="text-[#2c2418] tracking-[0.15em]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
                >
                  CHOOSE YOUR TYPEFACE
                </h3>
              </div>
              <div className="flex flex-col gap-3">
                {fonts.map((font) => (
                  <button
                    key={font.id}
                    onClick={() => setSelectedFont(font)}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      selectedFont.id === font.id
                        ? "border-[#c67a3c] bg-[#c67a3c]/5"
                        : "border-[#2c241812] hover:border-[#2c241830]"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span
                        className="text-[#2c2418]"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                      >
                        {font.name}
                      </span>
                      <span
                        className="text-[#8a7d6b]"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 500 }}
                      >
                        {font.style.toUpperCase()}
                      </span>
                    </div>
                    <p
                      className="text-[#2c2418] mb-1"
                      style={{
                        fontFamily: font.family,
                        fontSize: "24px",
                        fontWeight: font.weight,
                        letterSpacing: font.id === "josefin" ? "0.15em" : "0.05em",
                      }}
                    >
                      ABCDEFG
                    </p>
                    <p
                      className="text-[#8a7d6b]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", lineHeight: 1.4, fontWeight: 400 }}
                    >
                      {font.description}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Text input */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full bg-[#2c2418] text-[#f2ebe3] flex items-center justify-center"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
                >
                  2
                </span>
                <h3
                  className="text-[#2c2418] tracking-[0.15em]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
                >
                  TYPE YOUR WORD
                </h3>
              </div>
              <div className="relative">
                <input
                  type="text"
                  value={text}
                  onChange={(e) => setText(e.target.value.toUpperCase().slice(0, 16))}
                  placeholder="TYPE HERE..."
                  maxLength={16}
                  className="w-full bg-transparent border-2 border-[#2c241815] rounded-xl px-5 py-4 focus:outline-none focus:border-[#c67a3c] transition-colors text-[#2c2418]"
                  style={{
                    fontFamily: selectedFont.family,
                    fontSize: "22px",
                    fontWeight: selectedFont.weight,
                    letterSpacing: "0.15em",
                  }}
                />
                <span
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8a7d6b]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
                >
                  {text.length}/16
                </span>
              </div>
              <p
                className="text-[#8a7d6b] mt-2"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
              >
                Spaces are free — you only pay per printed character.
              </p>
            </div>

            {/* Step 3: Size */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full bg-[#2c2418] text-[#f2ebe3] flex items-center justify-center"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
                >
                  3
                </span>
                <h3
                  className="text-[#2c2418] tracking-[0.15em]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
                >
                  SELECT SIZE
                </h3>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {sizes.map((size) => (
                  <button
                    key={size.id}
                    onClick={() => setSelectedSize(size)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      selectedSize.id === size.id
                        ? "border-[#c67a3c] bg-[#c67a3c]/5"
                        : "border-[#2c241812] hover:border-[#2c241830]"
                    }`}
                  >
                    <span
                      className="block text-[#2c2418] mb-1"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "20px", fontWeight: 600 }}
                    >
                      {size.id}
                    </span>
                    <span
                      className="block text-[#8a7d6b] mb-2"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
                    >
                      {size.height} height
                    </span>
                    <span
                      className="block text-[#c67a3c]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600 }}
                    >
                      ${size.pricePerLetter}
                    </span>
                    <span
                      className="block text-[#8a7d6b]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 400 }}
                    >
                      per letter
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Color */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span
                  className="w-6 h-6 rounded-full bg-[#2c2418] text-[#f2ebe3] flex items-center justify-center"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
                >
                  4
                </span>
                <h3
                  className="text-[#2c2418] tracking-[0.15em]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
                >
                  PICK COLOR
                </h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setSelectedColor(color)}
                    className={`flex items-center gap-2.5 px-4 py-2.5 rounded-full border-2 transition-all ${
                      selectedColor.id === color.id
                        ? "border-[#c67a3c] bg-[#c67a3c]/5"
                        : "border-[#2c241812] hover:border-[#2c241830]"
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full shrink-0 border border-[#2c241815]"
                      style={{ backgroundColor: color.hex }}
                    />
                    <span
                      className="text-[#2c2418]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
                    >
                      {color.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Preview + Summary */}
          <div className="lg:flex-1 lg:sticky lg:top-8 lg:self-start">
            {/* Wall Preview */}
            <div className="mb-6">
              <p
                className="text-[#c67a3c] tracking-[0.25em] mb-3"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
              >
                WALL PREVIEW
              </p>
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[#e8ddd1]">
                <ImageWithFallback src={wallImg} alt="Wall preview" className="w-full h-full object-cover" />
                {/* Overlay for letters */}
                <div className="absolute inset-0 flex items-center justify-center px-4">
                  {text.length > 0 ? (
                    <div className="flex items-center justify-center gap-[2px] flex-wrap max-w-full">
                      {text.split("").map((char, i) => (
                        <span
                          key={i}
                          className="inline-block transition-all duration-300"
                          style={{
                            fontFamily: selectedFont.family,
                            fontSize: `${previewFontSize}px`,
                            fontWeight: selectedFont.weight,
                            color: selectedColor.hex,
                            letterSpacing: "0.08em",
                            textShadow:
                              selectedColor.id === "white"
                                ? "0 2px 12px rgba(0,0,0,0.15), 0 1px 3px rgba(0,0,0,0.1)"
                                : "0 2px 8px rgba(0,0,0,0.2)",
                            filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.15))",
                          }}
                        >
                          {char === " " ? "\u00A0" : char}
                        </span>
                      ))}
                    </div>
                  ) : (
                    <p
                      className="text-[#8a7d6b]/50 text-center"
                      style={{
                        fontFamily: "'Playfair Display', serif",
                        fontSize: "18px",
                        fontStyle: "italic",
                      }}
                    >
                      Type something to see the preview...
                    </p>
                  )}
                </div>
                {/* Size indicator */}
                <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-full bg-[#2c2418]/70 text-white/90 backdrop-blur-sm">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 500, letterSpacing: "0.1em" }}>
                    {selectedSize.height} HEIGHT
                  </span>
                </div>
              </div>
            </div>

            {/* Price Summary */}
            <div className="bg-[#2c2418] rounded-2xl p-6 md:p-8">
              <p
                className="text-[#c67a3c] tracking-[0.25em] mb-4"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
              >
                ORDER SUMMARY
              </p>

              <div className="space-y-3 mb-6 border-b border-white/10 pb-6">
                <div className="flex justify-between">
                  <span
                    className="text-[#f2ebe3]/60"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    Typeface
                  </span>
                  <span
                    className="text-[#f2ebe3]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                  >
                    {selectedFont.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span
                    className="text-[#f2ebe3]/60"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    Text
                  </span>
                  <span
                    className="text-[#f2ebe3]"
                    style={{
                      fontFamily: selectedFont.family,
                      fontSize: "14px",
                      fontWeight: selectedFont.weight,
                      letterSpacing: "0.1em",
                    }}
                  >
                    {text || "—"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span
                    className="text-[#f2ebe3]/60"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    Size
                  </span>
                  <span
                    className="text-[#f2ebe3]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                  >
                    {selectedSize.label} ({selectedSize.height})
                  </span>
                </div>
                <div className="flex justify-between">
                  <span
                    className="text-[#f2ebe3]/60"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    Color
                  </span>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white/20"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    <span
                      className="text-[#f2ebe3]"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                    >
                      {selectedColor.label}
                    </span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <span
                    className="text-[#f2ebe3]/60"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    Letters
                  </span>
                  <span
                    className="text-[#f2ebe3]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                  >
                    {charCount} x ${selectedSize.pricePerLetter}
                  </span>
                </div>
              </div>

              <div className="flex items-end justify-between mb-6">
                <span
                  className="text-[#f2ebe3]/60"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                >
                  Total
                </span>
                <div className="text-right">
                  <span
                    className="text-[#f2ebe3]"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "32px",
                      fontWeight: 400,
                      fontStyle: "italic",
                    }}
                  >
                    ${totalPrice}
                  </span>
                  <span
                    className="block text-[#f2ebe3]/40"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400, marginTop: "-2px" }}
                  >
                    shipping calculated at checkout
                  </span>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={charCount === 0}
                className={`w-full flex items-center justify-center gap-3 py-3.5 rounded-full transition-all tracking-[0.15em] ${
                  charCount > 0
                    ? "bg-[#c67a3c] text-white hover:bg-[#b06a2e] cursor-pointer"
                    : "bg-[#c67a3c]/30 text-white/40 cursor-not-allowed"
                }`}
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
              >
                <ShoppingCart size={16} />
                ADD TO CART
              </button>

              <div className="flex items-start gap-2 mt-4">
                <Info size={13} className="text-[#f2ebe3]/30 shrink-0 mt-0.5" />
                <p
                  className="text-[#f2ebe3]/30"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", lineHeight: 1.5, fontWeight: 400 }}
                >
                  Each letter is 3D printed in premium PLA+ filament. Production takes 5-7 business days.
                  Includes mounting adhesive strips and alignment template.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="px-6 md:px-12 lg:px-16 py-2">
        <div className="border-t border-[#2c241810]" />
      </div>

      {/* How it works */}
      <section className="px-6 md:px-12 lg:px-16 py-10 md:py-16">
        <p
          className="text-[#c67a3c] tracking-[0.25em] mb-2"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          HOW IT WORKS
        </p>
        <h2
          className="text-[#2c2418] mb-8 md:mb-12"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.15,
          }}
        >
          From Screen to Wall
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
          {[
            {
              step: "01",
              title: "Configure",
              desc: "Pick your typeface, type your word, choose size and color. See it live on the wall preview.",
            },
            {
              step: "02",
              title: "We Print",
              desc: "Each letter is individually 3D printed in high-quality PLA+ with a smooth matte finish. 5-7 business days.",
            },
            {
              step: "03",
              title: "You Mount",
              desc: "Use the included template and adhesive strips for perfect alignment. No drilling required.",
            },
          ].map((item) => (
            <div
              key={item.step}
              className="p-6 rounded-2xl border border-[#2c241810] hover:border-[#c67a3c]/30 transition-colors"
            >
              <span
                className="text-[#c67a3c] block mb-4"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "32px", fontWeight: 400, fontStyle: "italic" }}
              >
                {item.step}
              </span>
              <h3
                className="text-[#2c2418] mb-2"
                style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 500 }}
              >
                {item.title}
              </h3>
              <p
                className="text-[#8a7d6b]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.6, fontWeight: 400 }}
              >
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Divider */}
      <div className="px-6 md:px-12 lg:px-16 py-2">
        <div className="border-t border-[#2c241810]" />
      </div>

      {/* FAQ */}
      <section className="px-6 md:px-12 lg:px-16 py-10 md:py-16">
        <p
          className="text-[#c67a3c] tracking-[0.25em] mb-2"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          FAQ
        </p>
        <h2
          className="text-[#2c2418] mb-8"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            fontWeight: 400,
            fontStyle: "italic",
            lineHeight: 1.15,
          }}
        >
          Common Questions
        </h2>

        <div className="max-w-2xl flex flex-col">
          {faqs.map((faq, i) => (
            <div key={i} className="border-b border-[#2c241812]">
              <button
                onClick={() => setShowFaq(showFaq === i ? null : i)}
                className="w-full flex items-center justify-between py-5 text-left group"
              >
                <span
                  className="text-[#2c2418] group-hover:text-[#c67a3c] transition-colors pr-4"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 500 }}
                >
                  {faq.q}
                </span>
                {showFaq === i ? (
                  <ChevronUp size={18} className="text-[#c67a3c] shrink-0" />
                ) : (
                  <ChevronDown size={18} className="text-[#8a7d6b] shrink-0" />
                )}
              </button>
              {showFaq === i && (
                <p
                  className="text-[#5a4d3d] pb-5 -mt-1"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.7, fontWeight: 400 }}
                >
                  {faq.a}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
