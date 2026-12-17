import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import CircuitBackground from "./CircuitBackground";

export default function Layout() {
  return (
    <div className="relative flex flex-col min-h-screen bg-[#DAE5EA] text-wb-ink font-ui antialiased selection:bg-wb-orange selection:text-white">
      <CircuitBackground />
      <ScrollToTop />

      {/* Skip to Content for Accessibility */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[100] px-4 py-2 bg-wb-orange text-white font-key text-xs font-semibold rounded-xl"
      >
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
