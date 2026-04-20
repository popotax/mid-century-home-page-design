import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router";
import { Menu, X, ShoppingCart, ChevronDown } from "lucide-react";
import { useCart } from "../context/CartContext";
import { Cart } from "./Cart";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const shopCategories = [
  { 
    label: "Letters", 
    to: "/letters",
    image: "https://images.unsplash.com/photo-1770374385039-9a2df478ac27?w=400&q=80",
    description: "Custom 3D Typography"
  },
  { 
    label: "Lamps", 
    to: "/lamps",
    image: "https://images.unsplash.com/photo-1676318813569-569623e88339?w=400&q=80",
    description: "Mid-Century Lighting"
  },
  { 
    label: "Plants", 
    to: "/plants",
    image: "https://images.unsplash.com/photo-1611866734967-a59d38e03766?w=400&q=80",
    description: "Indoor Greenery"
  },
  { 
    label: "Cool Objects", 
    to: "/shop?category=Cool Objects",
    image: "https://images.unsplash.com/photo-1766431098696-b2469c9ff337?w=400&q=80",
    description: "Unique Accessories"
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [shopDropdownOpen, setShopDropdownOpen] = useState(false);
  const location = useLocation();
  const { totalItems } = useCart();

  const isActive = (to: string) => {
    if (to === "/") return location.pathname === "/";
    if (to.includes("?")) {
      const [path, query] = to.split("?");
      return location.pathname === path && location.search.includes(query);
    }
    return location.pathname.startsWith(to);
  };

  const isShopActive = () => {
    return (
      location.pathname === "/shop" ||
      location.pathname === "/letters" ||
      location.pathname === "/lamps" ||
      location.pathname === "/plants"
    );
  };

  useEffect(() => {
    setShopDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const shopButtonRef = useRef<HTMLDivElement>(null);
  const megaMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const currentRef = shopButtonRef.current;
    const currentMenuRef = megaMenuRef.current;

    const handleClickOutside = (event: MouseEvent) => {
      if (currentRef && !currentRef.contains(event.target as Node) && currentMenuRef && !currentMenuRef.contains(event.target as Node)) {
        setShopDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <nav className="w-full px-6 md:px-12 lg:px-16 py-6 flex items-center justify-between relative z-50 bg-[#f2ebe3]">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-center">
          <span
            className="tracking-[0.35em] text-[#2c2418]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "16px", fontWeight: 500 }}
          >
            MID&middot;CENTURY
          </span>
          <span
            className="tracking-[0.5em] text-[#2c2418] mt-[-2px]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "9px", fontWeight: 400 }}
          >
            INTERIOR
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 lg:gap-12">
          {/* Shop All with Mega Menu */}
          <div
            className="relative"
            ref={shopButtonRef}
          >
            <button
              className="flex items-center gap-1 text-[#2c2418] tracking-[0.1em] transition-colors hover:text-[#c67a3c]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13px",
                fontWeight: 400,
                borderBottom: isShopActive() ? "1.5px solid #c67a3c" : "none",
                paddingBottom: "2px",
              }}
              onClick={() => setShopDropdownOpen((prev) => !prev)}
            >
              SHOP ALL
              <ChevronDown size={14} className={`transition-transform ${shopDropdownOpen ? "rotate-180" : ""}`} />
            </button>
          </div>

          {/* New Arrivals */}
          <Link
            to="/new-arrivals"
            className="text-[#2c2418] tracking-[0.1em] transition-colors hover:text-[#c67a3c]"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 400,
              borderBottom: isActive("/new-arrivals") ? "1.5px solid #c67a3c" : "none",
              paddingBottom: "2px",
            }}
          >
            NEW ARRIVALS
          </Link>

          {/* About */}
          <Link
            to="/about"
            className="text-[#2c2418] tracking-[0.1em] transition-colors hover:text-[#c67a3c]"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13px",
              fontWeight: 400,
              borderBottom: isActive("/about") ? "1.5px solid #c67a3c" : "none",
              paddingBottom: "2px",
            }}
          >
            ABOUT
          </Link>

          {/* Cart */}
          <button onClick={() => setCartOpen(true)} className="ml-2 relative">
            <ShoppingCart size={22} className="text-[#2c2418]" />
            {totalItems > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 bg-[#c67a3c] text-white rounded-full flex items-center justify-center"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600 }}
              >
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile: Cart + Menu toggle */}
        <div className="md:hidden flex items-center gap-3">
          <button onClick={() => setCartOpen(true)} className="relative">
            <ShoppingCart size={22} className="text-[#2c2418]" />
            {totalItems > 0 && (
              <span
                className="absolute -top-1 -right-1 w-5 h-5 bg-[#c67a3c] text-white rounded-full flex items-center justify-center"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600 }}
              >
                {totalItems}
              </span>
            )}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X size={24} className="text-[#2c2418]" /> : <Menu size={24} className="text-[#2c2418]" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileOpen && (
          <div className="absolute top-full left-0 w-full bg-[#f2ebe3] border-t border-[#2c241820] py-6 px-6 flex flex-col gap-4 md:hidden shadow-lg">
            {/* Shop All Section */}
            <div>
              <Link
                to="/shop"
                onClick={() => setMobileOpen(false)}
                className="text-[#2c2418] tracking-[0.1em] block mb-3"
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "14px",
                  fontWeight: 500,
                  color: isShopActive() ? "#c67a3c" : "#2c2418",
                }}
              >
                SHOP ALL
              </Link>
              <div className="pl-4 flex flex-col gap-2">
                {shopCategories.map((cat) => (
                  <Link
                    key={cat.label}
                    to={cat.to}
                    onClick={() => setMobileOpen(false)}
                    className="text-[#8a7d6b] hover:text-[#c67a3c] transition-colors"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      fontWeight: 400,
                    }}
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-[#2c241820]" />

            {/* New Arrivals */}
            <Link
              to="/new-arrivals"
              onClick={() => setMobileOpen(false)}
              className="text-[#2c2418] tracking-[0.1em]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                color: isActive("/new-arrivals") ? "#c67a3c" : "#2c2418",
              }}
            >
              NEW ARRIVALS
            </Link>

            {/* About */}
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="text-[#2c2418] tracking-[0.1em]"
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "14px",
                fontWeight: 400,
                color: isActive("/about") ? "#c67a3c" : "#2c2418",
              }}
            >
              ABOUT
            </Link>
          </div>
        )}
      </nav>

      {/* Mega Menu Dropdown - Full Width */}
      {shopDropdownOpen && (
        <div
          className="hidden md:block fixed top-[88px] left-0 w-full bg-[#2c2418]/95 backdrop-blur-md z-40 border-t border-[#c67a3c]/20"
          ref={megaMenuRef}
        >
          <div className="max-w-7xl mx-auto px-12 lg:px-20 py-12">
            <div className="grid grid-cols-12 gap-8">
              {/* Left Side - Collections */}
              <div className="col-span-3">
                <h3
                  className="text-[#f2ebe3] mb-6 tracking-[0.15em]"
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: "11px",
                    fontWeight: 500,
                  }}
                >
                  COLLECTIONS
                </h3>
                <div className="flex flex-col gap-3">
                  <Link
                    to="/shop"
                    className="text-[#f2ebe3]/70 hover:text-[#c67a3c] transition-colors"
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: "14px",
                      fontWeight: 400,
                    }}
                    onClick={() => setShopDropdownOpen(false)}
                  >
                    Shop All
                  </Link>
                  {shopCategories.map((cat) => (
                    <Link
                      key={cat.label}
                      to={cat.to}
                      className="text-[#f2ebe3]/70 hover:text-[#c67a3c] transition-colors"
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: "14px",
                        fontWeight: 400,
                      }}
                      onClick={() => setShopDropdownOpen(false)}
                    >
                      {cat.label}
                    </Link>
                  ))}
                </div>
              </div>

              {/* Right Side - Visual Categories Grid */}
              <div className="col-span-9">
                <div className="grid grid-cols-2 gap-4">
                  {shopCategories.map((cat) => (
                    <Link
                      key={cat.label}
                      to={cat.to}
                      className="group relative rounded-xl overflow-hidden aspect-[16/10] border border-[#c67a3c]/20 hover:border-[#c67a3c] transition-all"
                      onClick={() => setShopDropdownOpen(false)}
                    >
                      <ImageWithFallback
                        src={cat.image}
                        alt={cat.label}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#2c2418]/90 via-[#2c2418]/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-5">
                        <span
                          className="text-[#c67a3c] block mb-1 tracking-[0.1em]"
                          style={{
                            fontFamily: "Inter, sans-serif",
                            fontSize: "10px",
                            fontWeight: 500,
                          }}
                        >
                          {cat.description.toUpperCase()}
                        </span>
                        <h4
                          className="text-[#f2ebe3]"
                          style={{
                            fontFamily: "'Playfair Display', serif",
                            fontSize: "22px",
                            fontWeight: 500,
                            fontStyle: "italic",
                          }}
                        >
                          {cat.label}
                        </h4>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <Cart open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}