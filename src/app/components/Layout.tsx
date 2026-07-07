import { Outlet } from "react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartProvider } from "../context/CartContext";

export function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#f2ebe3] overflow-x-hidden relative">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </CartProvider>
  );
}