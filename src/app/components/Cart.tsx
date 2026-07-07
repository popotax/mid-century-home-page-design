import { X, Plus, Minus, Trash2, ShoppingBag } from "lucide-react";
import { useNavigate } from "react-router";
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose,
} from "./ui/drawer";
import { useCart } from "../context/CartContext";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface CartProps {
  open: boolean;
  onClose: () => void;
}

export function Cart({ open, onClose }: CartProps) {
  const { items, updateQuantity, removeItem, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const goToCheckout = () => {
    onClose();
    navigate("/checkout");
  };

  return (
    <Drawer open={open} onOpenChange={onClose} direction="right">
      <DrawerContent className="bg-[#f2ebe3]">
        <DrawerHeader className="border-b border-[#2c241820]">
          <div className="flex items-center justify-between">
            <DrawerTitle
              className="text-[#2c2418]"
              style={{
                fontFamily: "'Playfair Display', serif",
                fontSize: "24px",
                fontWeight: 500,
                fontStyle: "italic",
              }}
            >
              Shopping Cart
            </DrawerTitle>
            <DrawerClose asChild>
              <button className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#2c241810] transition-colors">
                <X size={18} className="text-[#2c2418]" />
              </button>
            </DrawerClose>
          </div>
          {items.length > 0 && (
            <p
              className="text-[#8a7d6b] mt-1"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 400 }}
            >
              {items.length} {items.length === 1 ? "item" : "items"}
            </p>
          )}
        </DrawerHeader>

        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8">
            <div className="w-20 h-20 rounded-full bg-[#2c241810] flex items-center justify-center mb-4">
              <ShoppingBag size={32} className="text-[#8a7d6b]" />
            </div>
            <p
              className="text-[#2c2418] mb-2"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontStyle: "italic" }}
            >
              Your cart is empty
            </p>
            <p
              className="text-[#8a7d6b] text-center max-w-xs"
              style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", lineHeight: 1.6 }}
            >
              Start adding your favorite mid-century pieces
            </p>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white rounded-xl p-4 flex gap-4 border border-[#2c241810]"
                  >
                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#e8ddd1] shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3
                        className="text-[#2c2418] mb-1 truncate"
                        style={{
                          fontFamily: "'Playfair Display', serif",
                          fontSize: "15px",
                          fontWeight: 500,
                        }}
                      >
                        {item.name}
                      </h3>
                      <p
                        className="text-[#8a7d6b] mb-2"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "11px" }}
                      >
                        {item.category}
                      </p>
                      <div className="flex items-center justify-between">
                        <span
                          className="text-[#c67a3c]"
                          style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500 }}
                        >
                          ${item.price}
                        </span>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-6 h-6 rounded-full border border-[#2c241825] flex items-center justify-center hover:bg-[#2c2418] hover:text-[#f2ebe3] hover:border-[#2c2418] transition-colors"
                          >
                            <Minus size={12} />
                          </button>
                          <span
                            className="text-[#2c2418] w-6 text-center"
                            style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 500 }}
                          >
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-6 h-6 rounded-full border border-[#2c241825] flex items-center justify-center hover:bg-[#2c2418] hover:text-[#f2ebe3] hover:border-[#2c2418] transition-colors"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors shrink-0"
                    >
                      <Trash2 size={14} className="text-red-600" />
                    </button>
                  </div>
                ))}
              </div>

              {items.length > 0 && (
                <button
                  onClick={clearCart}
                  className="w-full mt-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.05em" }}
                >
                  Clear Cart
                </button>
              )}
            </div>

            <div className="border-t border-[#2c241820] p-4 bg-white">
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-[#2c2418]"
                  style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", fontWeight: 500, letterSpacing: "0.05em" }}
                >
                  SUBTOTAL
                </span>
                <span
                  className="text-[#2c2418]"
                  style={{ fontFamily: "'Playfair Display', serif", fontSize: "24px", fontWeight: 500 }}
                >
                  ${totalPrice.toFixed(2)}
                </span>
              </div>
              <p
                className="text-[#8a7d6b] mb-4 text-center"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", lineHeight: 1.5 }}
              >
                Shipping and taxes calculated at checkout
              </p>
              <button
                onClick={goToCheckout}
                className="w-full bg-[#c67a3c] text-white py-3 rounded-full hover:bg-[#b06a2e] transition-colors"
                style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, letterSpacing: "0.15em" }}
              >
                PROCEED TO CHECKOUT
              </button>
            </div>
          </>
        )}
      </DrawerContent>
    </Drawer>
  );
}
