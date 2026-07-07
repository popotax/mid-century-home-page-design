import { useState } from "react";
import { Link, useNavigate } from "react-router";
import {
  ChevronLeft,
  CreditCard,
  Landmark,
  Banknote,
  ShoppingBag,
  CheckCircle2,
  ArrowRight,
  Lock,
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useCart } from "../context/CartContext";
import { toast } from "sonner";

const provinces = [
  "Distrito Nacional",
  "Santo Domingo",
  "Santiago",
  "La Vega",
  "Puerto Plata",
  "San Cristóbal",
  "La Romana",
  "San Pedro de Macorís",
  "La Altagracia",
  "Duarte",
  "Espaillat",
  "Azua",
  "Barahona",
  "Monseñor Nouel",
  "Peravia",
  "Otra provincia",
];

const paymentMethods = [
  {
    id: "card",
    label: "Credit / Debit Card",
    icon: CreditCard,
    note: "Visa, Mastercard — processed securely.",
  },
  {
    id: "transfer",
    label: "Bank Transfer",
    icon: Landmark,
    note: "We'll email you the account details to complete your order.",
  },
  {
    id: "cash",
    label: "Cash on Delivery",
    icon: Banknote,
    note: "Pay when your order arrives. Available nationwide.",
  },
];

const inputClass =
  "w-full bg-transparent border-2 border-[#2c241815] rounded-xl px-4 py-3 focus:outline-none focus:border-[#c67a3c] transition-colors text-[#2c2418] placeholder:text-[#8a7d6b]/60";
const inputStyle = { fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 400 } as const;

function Label({ children }: { children: React.ReactNode }) {
  return (
    <label
      className="block text-[#2c2418] mb-2 tracking-[0.1em]"
      style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
    >
      {children}
    </label>
  );
}

function SectionHeader({ step, title }: { step: string; title: string }) {
  return (
    <div className="flex items-center gap-2 mb-5">
      <span
        className="w-6 h-6 rounded-full bg-[#2c2418] text-[#f2ebe3] flex items-center justify-center"
        style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600 }}
      >
        {step}
      </span>
      <h2
        className="text-[#2c2418] tracking-[0.15em]"
        style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
      >
        {title}
      </h2>
    </div>
  );
}

export function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [payment, setPayment] = useState(paymentMethods[0]);
  const [placed, setPlaced] = useState(false);
  const [orderNumber] = useState(() => `MC-${Math.floor(1000 + Math.random() * 9000)}`);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    province: "",
    notes: "",
  });

  const shipping = totalPrice >= 100 ? 0 : 10;
  const total = totalPrice + shipping;

  const set = (field: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm({ ...form, [field]: e.target.value });

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.address || !form.province) {
      toast.error("Missing information", {
        description: "Please fill in your contact and shipping details.",
      });
      return;
    }
    setPlaced(true);
    clearCart();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // ---- Confirmation state ----
  if (placed) {
    return (
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-24">
        <div className="max-w-lg mx-auto text-center">
          <div className="w-20 h-20 rounded-full bg-[#6b7c51]/10 flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={36} className="text-[#6b7c51]" />
          </div>
          <p
            className="text-[#c67a3c] tracking-[0.25em] mb-3"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
          >
            ORDER {orderNumber}
          </p>
          <h1
            className="text-[#2c2418] mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              fontWeight: 400,
              lineHeight: 1.15,
            }}
          >
            Thank You, <em>{form.name.split(" ")[0]}</em>
          </h1>
          <p
            className="text-[#5a4d3d] mb-8"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", lineHeight: 1.8 }}
          >
            Your order has been received. We've sent a confirmation to{" "}
            <span style={{ fontWeight: 600 }}>{form.email}</span>
            {payment.id === "transfer" &&
              " along with the bank details to complete your payment"}
            . We'll contact you at {form.phone} to coordinate delivery.
          </p>
          <Link
            to="/shop"
            className="inline-flex items-center gap-3 bg-[#c67a3c] rounded-full px-7 py-3 text-white hover:bg-[#b06a2e] transition-all"
            style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
          >
            CONTINUE SHOPPING
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    );
  }

  // ---- Empty cart state ----
  if (items.length === 0) {
    return (
      <section className="px-6 md:px-12 lg:px-16 py-16 md:py-24 text-center">
        <div className="w-20 h-20 rounded-full bg-[#2c241810] flex items-center justify-center mx-auto mb-6">
          <ShoppingBag size={32} className="text-[#8a7d6b]" />
        </div>
        <h1
          className="text-[#2c2418] mb-3"
          style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 400 }}
        >
          Your cart is empty
        </h1>
        <p
          className="text-[#8a7d6b] mb-8"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "14px" }}
        >
          Add some pieces before checking out.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-3 bg-[#c67a3c] rounded-full px-7 py-3 text-white hover:bg-[#b06a2e] transition-all"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", letterSpacing: "0.15em", fontWeight: 500 }}
        >
          GO TO SHOP
          <ArrowRight size={16} />
        </Link>
      </section>
    );
  }

  // ---- Checkout form ----
  return (
    <>
      <section className="px-6 md:px-12 lg:px-16 pb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-1 text-[#8a7d6b] hover:text-[#c67a3c] transition-colors mb-4"
          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500 }}
        >
          <ChevronLeft size={14} />
          BACK
        </button>
        <h1
          className="text-[#2c2418]"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(2rem, 4vw, 3rem)",
            fontWeight: 400,
            lineHeight: 1.1,
          }}
        >
          <em>Checkout</em>
        </h1>
      </section>

      <section className="px-6 md:px-12 lg:px-16 pb-16 md:pb-24">
        <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-10 lg:gap-16">
          {/* Left: form */}
          <div className="lg:flex-[1.2] flex flex-col gap-10">
            {/* Contact */}
            <div>
              <SectionHeader step="1" title="CONTACT" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label>FULL NAME</Label>
                  <input type="text" value={form.name} onChange={set("name")} placeholder="Your name" className={inputClass} style={inputStyle} />
                </div>
                <div>
                  <Label>EMAIL</Label>
                  <input type="email" value={form.email} onChange={set("email")} placeholder="you@email.com" className={inputClass} style={inputStyle} />
                </div>
                <div>
                  <Label>PHONE / WHATSAPP</Label>
                  <input type="tel" value={form.phone} onChange={set("phone")} placeholder="(809) 555-0000" className={inputClass} style={inputStyle} />
                </div>
              </div>
            </div>

            {/* Shipping */}
            <div>
              <SectionHeader step="2" title="SHIPPING ADDRESS" />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <Label>STREET ADDRESS</Label>
                  <input type="text" value={form.address} onChange={set("address")} placeholder="Street, number, apartment" className={inputClass} style={inputStyle} />
                </div>
                <div>
                  <Label>CITY / SECTOR</Label>
                  <input type="text" value={form.city} onChange={set("city")} placeholder="City or sector" className={inputClass} style={inputStyle} />
                </div>
                <div>
                  <Label>PROVINCE</Label>
                  <select
                    value={form.province}
                    onChange={set("province")}
                    className={`${inputClass} appearance-none ${form.province ? "" : "text-[#8a7d6b]/60"}`}
                    style={inputStyle}
                  >
                    <option value="" disabled>
                      Select province
                    </option>
                    {provinces.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="md:col-span-2">
                  <Label>DELIVERY NOTES (OPTIONAL)</Label>
                  <textarea
                    value={form.notes}
                    onChange={set("notes")}
                    placeholder="Reference points, preferred delivery time..."
                    rows={2}
                    className={`${inputClass} resize-none`}
                    style={inputStyle}
                  />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div>
              <SectionHeader step="3" title="PAYMENT METHOD" />
              <div className="flex flex-col gap-3">
                {paymentMethods.map((method) => {
                  const Icon = method.icon;
                  const selected = payment.id === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPayment(method)}
                      className={`w-full text-left p-4 rounded-xl border-2 transition-all flex items-center gap-4 ${
                        selected
                          ? "border-[#c67a3c] bg-[#c67a3c]/5"
                          : "border-[#2c241812] hover:border-[#2c241830]"
                      }`}
                    >
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                          selected ? "bg-[#c67a3c] text-white" : "bg-[#2c241810] text-[#8a7d6b]"
                        }`}
                      >
                        <Icon size={18} />
                      </div>
                      <div>
                        <span
                          className="block text-[#2c2418]"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
                        >
                          {method.label}
                        </span>
                        <span
                          className="block text-[#8a7d6b] mt-0.5"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "12px" }}
                        >
                          {method.note}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {payment.id === "card" && (
                <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 p-5 rounded-xl border border-[#2c241812] bg-white/50">
                  <div className="md:col-span-2">
                    <Label>CARD NUMBER</Label>
                    <input type="text" inputMode="numeric" placeholder="1234 5678 9012 3456" className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <Label>EXPIRY</Label>
                    <input type="text" placeholder="MM/YY" className={inputClass} style={inputStyle} />
                  </div>
                  <div>
                    <Label>CVC</Label>
                    <input type="text" inputMode="numeric" placeholder="123" className={inputClass} style={inputStyle} />
                  </div>
                  <p
                    className="md:col-span-2 flex items-center gap-2 text-[#8a7d6b]"
                    style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}
                  >
                    <Lock size={12} />
                    Demo only — payment processing is not connected yet.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: order summary */}
          <div className="lg:flex-1 lg:sticky lg:top-8 lg:self-start">
            <div className="bg-[#2c2418] rounded-2xl p-6 md:p-8">
              <p
                className="text-[#c67a3c] tracking-[0.25em] mb-5"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 500 }}
              >
                ORDER SUMMARY
              </p>

              <div className="flex flex-col gap-4 mb-6 border-b border-white/10 pb-6 max-h-[320px] overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div className="w-14 h-14 rounded-lg overflow-hidden bg-[#f2ebe3]/10 shrink-0 relative">
                      <ImageWithFallback src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      {item.quantity > 1 && (
                        <span
                          className="absolute -top-0 -right-0 w-5 h-5 bg-[#c67a3c] text-white rounded-full flex items-center justify-center"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600 }}
                        >
                          {item.quantity}
                        </span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p
                        className="text-[#f2ebe3] truncate"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                      >
                        {item.name}
                      </p>
                      <p
                        className="text-[#f2ebe3]/50"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}
                      >
                        {item.category}
                      </p>
                    </div>
                    <span
                      className="text-[#f2ebe3] shrink-0"
                      style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                    >
                      ${(item.price * item.quantity).toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col gap-2.5 mb-6 border-b border-white/10 pb-6">
                <div className="flex justify-between">
                  <span className="text-[#f2ebe3]/60" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                    Subtotal
                  </span>
                  <span className="text-[#f2ebe3]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
                    ${totalPrice.toFixed(2)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-[#f2ebe3]/60" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                    Shipping
                  </span>
                  <span className="text-[#f2ebe3]" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}>
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping === 0 ? (
                  <p className="text-[#6b7c51]" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
                    Free shipping on orders over $100
                  </p>
                ) : (
                  <p className="text-[#f2ebe3]/40" style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}>
                    Add ${(100 - totalPrice).toFixed(0)} more for free shipping
                  </p>
                )}
              </div>

              <div className="flex items-end justify-between mb-6">
                <span className="text-[#f2ebe3]/60" style={{ fontFamily: "Inter, sans-serif", fontSize: "13px" }}>
                  Total
                </span>
                <span
                  className="text-[#f2ebe3]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", fontWeight: 400 }}
                >
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-3 bg-[#c67a3c] text-white py-3.5 rounded-full hover:bg-[#b06a2e] transition-all tracking-[0.15em]"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600 }}
              >
                <Lock size={14} />
                PLACE ORDER
              </button>

              <p
                className="text-[#f2ebe3]/30 text-center mt-4"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", lineHeight: 1.5 }}
              >
                By placing your order you agree to our Terms of Service and Privacy Policy.
              </p>
            </div>
          </div>
        </form>
      </section>
    </>
  );
}
