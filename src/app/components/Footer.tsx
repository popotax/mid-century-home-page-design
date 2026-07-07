import { useState } from "react";
import { ChevronDown } from "lucide-react";

const footerSections = [
  { title: "SHOP", links: ["Letters", "Lamps", "Plants", "Cool Objects", "New Arrivals"] },
  { title: "COMPANY", links: ["About Us", "Journal", "Contact"] },
  { title: "SUPPORT", links: ["Shipping & Returns", "Care Guide", "FAQ", "Privacy Policy", "Terms of Service"] },
];

function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      <a
        href="#"
        aria-label="Instagram"
        className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center hover:border-[#c67a3c] hover:text-[#c67a3c] transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      </a>
      <a
        href="#"
        aria-label="Pinterest"
        className="w-9 h-9 rounded-full border border-[#2c241830] flex items-center justify-center hover:border-[#c67a3c] hover:text-[#c67a3c] transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 0 1 .083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.627 0 12-5.373 12-12S18.627 0 12 0z" />
        </svg>
      </a>
    </div>
  );
}

export function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [email, setEmail] = useState("");

  const toggle = (title: string) => {
    setOpenSection(openSection === title ? null : title);
  };

  return (
    <footer className="px-6 md:px-12 lg:px-16 py-10 md:py-12 border-t border-[#2c241815]">
      {/* Newsletter strip */}
      <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between md:gap-6 pb-8 md:pb-10 mb-8 md:mb-10 border-b border-[#2c241815]">
        <p
          className="text-[#2c2418] tracking-[0.08em] shrink-0"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          SIGN UP FOR DESIGN INSPIRATION
        </p>
        <div className="flex items-center gap-3 flex-1 max-w-md w-full">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email address"
            aria-label="Email address"
            className="flex-1 border-b border-[#2c241840] bg-transparent py-2 focus:outline-none focus:border-[#c67a3c] transition-colors"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 400 }}
          />
          <button
            className="bg-[#c67a3c] text-white px-5 py-2.5 rounded-full hover:bg-[#b06a2e] transition-colors tracking-[0.12em] shrink-0"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
          >
            SUBSCRIBE
          </button>
        </div>
        <SocialIcons />
      </div>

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

      <div className="mt-8 md:mt-12 pt-5 md:pt-6 border-t border-[#2c241810]">
        <p
          className="text-[#8a7d6b]"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 400 }}
        >
          &copy; 2026 Mid&middot;Century Interior
        </p>
      </div>
    </footer>
  );
}
