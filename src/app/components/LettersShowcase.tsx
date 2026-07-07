import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router";

const fonts = [
  { id: "playfair", name: "Playfair", family: "'Playfair Display', serif", weight: 700 },
  { id: "josefin", name: "Josefin", family: "'Josefin Sans', sans-serif", weight: 600 },
  { id: "baskerville", name: "Baskerville", family: "'Libre Baskerville', serif", weight: 700 },
];

const colors = [
  { id: "white", label: "Arctic White", hex: "#f5f0ea" },
  { id: "terracotta", label: "Terracotta", hex: "#c67a3c" },
  { id: "olive", label: "Olive Green", hex: "#6b7c51" },
  { id: "mustard", label: "Mustard", hex: "#d4a843" },
];

export function LettersShowcase() {
  const [text, setText] = useState("HOME");
  const [font, setFont] = useState(fonts[0]);
  const [color, setColor] = useState(colors[1]);

  return (
    <section className="px-6 md:px-12 lg:px-16 py-12 md:py-16">
      <div className="bg-[#2c2418] rounded-2xl md:rounded-[2rem] p-8 md:p-12 lg:p-16 overflow-hidden relative">
        {/* Decorative circle — same motif as hero */}
        <div className="hidden lg:block absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[#c67a3c] opacity-10" />

        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center relative z-10">
          {/* Copy */}
          <div className="flex-1 text-center lg:text-left">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-3"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
            >
              MADE JUST FOR YOU
            </p>
            <h2
              className="text-[#f2ebe3] mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem, 3.5vw, 3rem)",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              Your Words, <em>On Your Wall</em>
            </h2>
            <p
              className="text-[#f2ebe3]/60 max-w-md mb-8 mx-auto lg:mx-0"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.7, fontWeight: 400 }}
            >
              3D-printed letters in mid-century typefaces. Pick a font, a color and a
              size — we print and ship them ready to mount. Try it:
            </p>
            <Link
              to="/letters"
              className="inline-flex items-center gap-3 bg-[#c67a3c] rounded-full px-7 py-3 text-white hover:bg-[#b06a2e] transition-all"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
            >
              DESIGN YOURS
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Mini configurator */}
          <div className="flex-1 w-full max-w-lg">
            {/* Preview */}
            <div className="rounded-2xl bg-[#f2ebe3] aspect-[16/9] flex items-center justify-center px-6 mb-5 overflow-hidden">
              <span
                className="transition-all duration-300 text-center break-all"
                style={{
                  fontFamily: font.family,
                  fontWeight: font.weight,
                  fontSize: text.length > 8 ? "2rem" : "3rem",
                  color: color.hex,
                  letterSpacing: "0.08em",
                  textShadow: "0 2px 10px rgba(0,0,0,0.18)",
                }}
              >
                {text || "TYPE..."}
              </span>
            </div>

            {/* Input */}
            <input
              type="text"
              value={text}
              onChange={(e) => setText(e.target.value.toUpperCase().slice(0, 12))}
              placeholder="TYPE YOUR WORD..."
              maxLength={12}
              aria-label="Type your word to preview"
              className="w-full bg-transparent border-2 border-[#f2ebe3]/20 rounded-xl px-4 py-3 mb-4 focus:outline-none focus:border-[#c67a3c] transition-colors text-[#f2ebe3]"
              style={{ fontFamily: font.family, fontSize: "16px", fontWeight: font.weight, letterSpacing: "0.1em" }}
            />

            {/* Font + color pickers */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex gap-2">
                {fonts.map((f) => (
                  <button
                    key={f.id}
                    onClick={() => setFont(f)}
                    aria-label={`Font ${f.name}`}
                    className={`px-3.5 py-1.5 rounded-full border transition-all ${
                      font.id === f.id
                        ? "border-[#c67a3c] text-[#c67a3c]"
                        : "border-[#f2ebe3]/20 text-[#f2ebe3]/60 hover:border-[#f2ebe3]/50"
                    }`}
                    style={{ fontFamily: f.family, fontSize: "12px", fontWeight: f.weight }}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
              <div className="flex gap-2.5">
                {colors.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setColor(c)}
                    aria-label={`Color ${c.label}`}
                    className={`w-7 h-7 rounded-full border-2 transition-all ${
                      color.id === c.id ? "border-[#c67a3c] scale-110" : "border-transparent"
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
