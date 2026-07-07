import { useEffect } from "react";
import { Outlet, useLocation } from "react-router";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { CartProvider } from "../context/CartContext";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function Layout() {
  return (
    <CartProvider>
      <div className="min-h-screen bg-[#f2ebe3] overflow-x-hidden relative">
        <ScrollToTop />
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </CartProvider>
  );
}