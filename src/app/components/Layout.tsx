import { Outlet } from "react-router";
import { Navbar } from "./Navbar";
import { Newsletter } from "./Newsletter";
import { Footer } from "./Footer";
import { CartProvider } from "../context/CartContext";

export function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#f2ebe3] overflow-x-hidden relative">
        <Navbar />
        <Outlet />
        <Newsletter />
        <Footer />
      </div>
    </CartProvider>
  );
}