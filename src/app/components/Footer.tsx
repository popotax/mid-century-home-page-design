import { useState } from "react";
import { ChevronDown } from "lucide-react";

const footerSections = [
  { title: "SHOP", links: ["Furniture", "Lighting", "Decor", "Textiles", "Art Prints"] },
  { title: "COMPANY", links: ["About Us", "Projects", "Journal", "Careers", "Contact"] },
  { title: "SUPPORT", links: ["Shipping & Returns", "Care Guide", "FAQ", "Privacy Policy", "Terms of Service"] },
];

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);

  const toggle = (title: string) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <footer className="px-6 md:px-12 lg:px-16 py-10 md:py-12 border-t border-[#2c241815]">
      {/* Desktop: 4-col grid */}
      <div className="hidden md:grid md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <span
              className="tracking-[0.35em] text-[#2c2418]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
            >
              MID&middot;CENTURY
            </span>
            <br />
            <span
              className="tracking-[0.5em] text-[#2c2418]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "8px", fontWeight: 400 }}
            >
              INTERIOR
            </span>
          </div>
          <p
            className="text-[#8a7d6b] max-w-[220px]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.7, fontWeight: 400 }}
          >
            Bringing the warmth of mid-century design into modern homes since 2018.
          </p>
        </div>

        {footerSections.map((section) => (
          <div key={section.title}>
            <h4
              className="text-[#2c2418] mb-4 tracking-[0.15em]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
            >
              {section.title}
            </h4>
            <div className="flex flex-col gap-2.5">
              {section.links.map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-[#8a7d6b] hover:text-[#c67a3c] transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Mobile: accordion-style footer */}
      <div className="md:hidden">
        {/* Brand */}
        <div className="mb-6">
          <div className="mb-3">
            <span
              className="tracking-[0.35em] text-[#2c2418]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
            >
              MID&middot;CENTURY
            </span>
            <br />
            <span
              className="tracking-[0.5em] text-[#2c2418]"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "8px", fontWeight: 400 }}
            >
              INTERIOR
            </span>
          </div>
          <p
            className="text-[#8a7d6b]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.6, fontWeight: 400 }}
          >
            Bringing the warmth of mid-century design into modern homes since 2018.
          </p>
        </div>

        {/* Accordion sections */}
        {footerSections.map((section) => (
          <div key={section.title} className="border-t border-[#2c241815]">
            <button
              onClick={() => toggle(section.title)}
              className="w-full flex items-center justify-between py-4"
            >
              <span
                className="text-[#2c2418] tracking-[0.15em]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
              >
                {section.title}
              </span>
              <ChevronDown
                size={16}
                className={`text-[#8a7d6b] transition-transform ${openSection === section.title ? "rotate-180" : ""}`}
              />
            </button>
            {openSection === section.title && (
              <div className="flex flex-col gap-2.5 pb-4">
                {section.links.map((item) => (
                  <a
                    key={item}
                    href="#"
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    {item}
                  </a>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="mt-8 md:mt-12 pt-5 md:pt-6 border-t border-[#2c241810] flex justify-between items-center">
        <p
          className="text-[#8a7d6b]"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
        >
          &copy; 2026 Mid&middot;Century Interior
        </p>
        <div className="hidden md:flex items-center gap-1">
          <div className="grid grid-cols-4 gap-[3px] opacity-20">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="w-1 h-1 bg-[#2c2418]" />
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
