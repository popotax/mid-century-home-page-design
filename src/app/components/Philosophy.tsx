import { ImageWithFallback } from "./figma/ImageWithFallback";

const kitchenImg =
  "https://images.unsplash.com/photo-1759668498967-1724dd994cd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaWQlMjBjZW50dXJ5JTIwbW9kZXJuJTIwa2l0Y2hlbiUyMHJldHJvfGVufDF8fHx8MTc3MzU5NzQ2OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

const values = [
  { number: "01", title: "Organic Materials", desc: "Teak, walnut, brass & leather sourced for quality and warmth." },
  { number: "02", title: "Clean Lines", desc: "Functional elegance rooted in Scandinavian and American modernism." },
  { number: "03", title: "Lasting Craft", desc: "Pieces built to endure, designed to inspire for generations." },
];

export function Philosophy() {
  return (
    <section className="px-6 md:px-12 lg:px-16 py-12 md:py-16">
      {/* Mobile/Tablet: image on top with responsive aspect ratio */}
      <div className="lg:hidden mb-8 rounded-2xl overflow-hidden aspect-[16/9] sm:aspect-[2/1]">
        <ImageWithFallback
          src={kitchenImg}
          alt="Mid century kitchen"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
        {/* Image: only visible on large desktop as side panel */}
        <div className="hidden lg:block flex-1 rounded-[2rem] overflow-hidden aspect-[4/3]">
          <ImageWithFallback
            src={kitchenImg}
            alt="Mid century kitchen"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="flex-1">
          <p
            className="text-[#c67a3c] tracking-[0.25em] mb-3"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
          >
            OUR PHILOSOPHY
          </p>
          <h2
            className="text-[#2c2418] mb-4 md:mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.6rem, 3vw, 2.5rem)",
              fontWeight: 400,
              fontStyle: "italic",
              lineHeight: 1.15,
            }}
          >
            Where Form Meets
            <br />
            Function
          </h2>
          <p
            className="text-[#5a4d3d] mb-8 md:mb-10 max-w-md"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.7, fontWeight: 400 }}
          >
            We believe in the enduring beauty of mid-century design. Every piece in our collection is chosen for its ability to transform spaces with warmth, simplicity, and character.
          </p>

          <div className="flex flex-col gap-5 md:gap-6">
            {values.map((v) => (
              <div key={v.number} className="flex gap-4 md:gap-5 items-start">
                <span
                  className="text-[#c67a3c] shrink-0 mt-1"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 400, fontStyle: "italic" }}
                >
                  {v.number}
                </span>
                <div className="border-t border-[#2c241820] pt-3 flex-1">
                  <h4
                    className="text-[#2c2418] mb-1"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 500 }}
                  >
                    {v.title}
                  </h4>
                  <p
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.6, fontWeight: 400 }}
                  >
                    {v.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
