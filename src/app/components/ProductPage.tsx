import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router";
import { ShoppingCart, Minus, Plus, ChevronLeft, Truck, RotateCcw, ShieldCheck, ArrowRight } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";
import { getProduct, getRelated, formatPrice } from "../data/products";

export function ProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = getProduct(Number(id));
  const [quantity, setQuantity] = useState(1);
  const [activeImage, setActiveImage] = useState(0);
  const { addItem } = useCart();

  if (!product) {
    return (
      <section className="px-6 md:px-12 lg:px-16 py-24 text-center">
        <p
          className="text-[#2c2418] mb-4"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px" }}
        >
          Product not found
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 text-[#c67a3c] hover:underline"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
        >
          Back to shop
          <ArrowRight size={14} />
        </Link>
      </section>
    );
  }

  const gallery = product.gallery ?? [product.image];
  const related = getRelated(product);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: `product-${product.id}`,
        name: product.name,
        price: product.price,
        image: product.image,
        category: product.category,
      });
    }
    toast.success("Added to cart", {
      description: `${quantity} × ${product.name}`,
    });
  };

  return (
    <>
      {/* Breadcrumb */}
      <section className="px-6 md:px-12 lg:px-16 pb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-1 text-[#8a7d6b] hover:text-[#c67a3c] transition-colors mr-2"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
          >
            <ChevronLeft size={14} />
            BACK
          </button>
          <Link
            to="/shop"
            className="text-[#8a7d6b] hover:text-[#c67a3c] transition-colors"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}
          >
            Shop
          </Link>
          <span className="text-[#8a7d6b]" style={{ fontSize: "12px" }}>/</span>
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="text-[#8a7d6b] hover:text-[#c67a3c] transition-colors"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}
          >
            {product.category}
          </Link>
          <span className="text-[#8a7d6b]" style={{ fontSize: "12px" }}>/</span>
          <span
            className="text-[#2c2418]"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
          >
            {product.name}
          </span>
        </div>
      </section>

      {/* Product */}
      <section className="px-6 md:px-12 lg:px-16 pb-12 md:pb-16">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16">
          {/* Gallery */}
          <div className="lg:flex-[1.1]">
            <div className="rounded-2xl md:rounded-[2rem] overflow-hidden aspect-square bg-[#e8ddd1] relative mb-4">
              <ImageWithFallback
                src={gallery[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              {product.tag && (
                <div
                  className="absolute top-4 left-4 px-3 py-1 rounded-full bg-[#c67a3c] text-white"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", letterSpacing: "0.1em", fontWeight: 600 }}
                >
                  {product.tag.toUpperCase()}
                </div>
              )}
            </div>
            {gallery.length > 1 && (
              <div className="flex gap-3">
                {gallery.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    aria-label={`View image ${i + 1}`}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-[#c67a3c]" : "border-transparent opacity-60 hover:opacity-100"
                    }`}
                  >
                    <ImageWithFallback src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info */}
          <div className="lg:flex-1 lg:max-w-lg">
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-3"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
            >
              {product.category.toUpperCase()} · {product.style.toUpperCase()}
            </p>
            <h1
              className="text-[#2c2418] mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              {product.name}
            </h1>
            <p
              className="text-[#c67a3c] mb-6"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "24px", fontWeight: 600 }}
            >
              {formatPrice(product.price)}
            </p>
            <p
              className="text-[#5a4d3d] mb-8"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.8, fontWeight: 400 }}
            >
              {product.description}
            </p>

            {/* Details */}
            <div className="mb-8">
              <h3
                className="text-[#2c2418] tracking-[0.15em] mb-3"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
              >
                DETAILS
              </h3>
              <ul className="flex flex-col gap-2">
                {product.details.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-3 text-[#5a4d3d]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#c67a3c] shrink-0" />
                    {d}
                  </li>
                ))}
              </ul>
            </div>

            {/* Letters cross-sell */}
            {product.category === "Letters" && (
              <Link
                to="/letters"
                className="flex items-center justify-between gap-3 p-4 rounded-xl border border-[#c67a3c]/40 bg-[#c67a3c]/5 hover:border-[#c67a3c] transition-colors mb-8"
              >
                <div>
                  <p
                    className="text-[#2c2418] mb-0.5"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 500 }}
                  >
                    Want a full word?
                  </p>
                  <p
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}
                  >
                    Design custom letters — any word, size and color.
                  </p>
                </div>
                <ArrowRight size={18} className="text-[#c67a3c] shrink-0" />
              </Link>
            )}

            {/* Quantity + Add to cart */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-3 border-2 border-[#2c241815] rounded-full px-4 py-2.5">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  aria-label="Decrease quantity"
                  className="text-[#2c2418] hover:text-[#c67a3c] transition-colors disabled:opacity-30"
                  disabled={quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span
                  className="text-[#2c2418] w-8 text-center"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "15px", fontWeight: 600 }}
                >
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  aria-label="Increase quantity"
                  className="text-[#2c2418] hover:text-[#c67a3c] transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                className="flex-1 flex items-center justify-center gap-3 bg-[#c67a3c] text-white py-3.5 rounded-full hover:bg-[#b06a2e] transition-all tracking-[0.15em]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
              >
                <ShoppingCart size={16} />
                ADD TO CART
              </button>
            </div>

            {/* Trust row */}
            <div className="grid grid-cols-3 gap-3 pt-6 border-t border-[#2c241812]">
              {[
                { icon: Truck, label: "Nationwide delivery" },
                { icon: RotateCcw, label: "30-day returns" },
                { icon: ShieldCheck, label: "Quality guarantee" },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <Icon size={18} className="text-[#c67a3c]" />
                  <span
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", lineHeight: 1.4 }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="px-6 md:px-12 lg:px-16 py-2">
        <div className="border-t border-[#2c241810]" />
      </div>

      {/* Related */}
      <section className="px-6 md:px-12 lg:px-16 py-10 md:py-14">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p
              className="text-[#c67a3c] tracking-[0.25em] mb-2"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
            >
              KEEP EXPLORING
            </p>
            <h2
              className="text-[#2c2418]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "clamp(1.4rem, 3vw, 2.2rem)",
                fontWeight: 400,
                lineHeight: 1.1,
              }}
            >
              You May <em>Also Like</em>
            </h2>
          </div>
          <Link
            to="/shop"
            className="hidden md:inline-flex items-center gap-2 text-[#2c2418] border-b border-[#2c2418] pb-1 hover:text-[#c67a3c] hover:border-[#c67a3c] transition-colors"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
          >
            SHOP ALL
            <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 md:gap-6">
          {related.map((p) => (
            <Link key={p.id} to={`/product/${p.id}`} className="group cursor-pointer block">
              <div className="rounded-2xl overflow-hidden aspect-square relative bg-[#e8ddd1] mb-3">
                <ImageWithFallback
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3
                    className="text-[#2c2418] mb-0.5 group-hover:text-[#c67a3c] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 500 }}
                  >
                    {p.name}
                  </h3>
                  <p
                    className="text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}
                  >
                    {p.category}
                  </p>
                </div>
                <span
                  className="text-[#c67a3c] shrink-0"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                >
                  {formatPrice(p.price)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
