import React from "react";
import { Link } from "react-router-dom";
import { Home, Compass, AlertTriangle } from "lucide-react";

export default function NotFound() {
  return (
    <div className="bg-wb-canvas wb-grid-bg text-wb-ink min-h-[80vh] flex items-center justify-center py-24 px-4">
      <div className="max-w-xl w-full p-8 sm:p-12 wb-panel space-y-6 text-center">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#E8EFFA] border border-wb-orange/30 text-xs font-key text-wb-orange font-semibold">
          <AlertTriangle className="w-4 h-4 text-wb-orange" />
          <span>FAULT CODE: 0x404 // TRACE_OPEN</span>
        </div>

        <div className="space-y-2">
          <h1 className="text-6xl sm:text-7xl font-brand font-bold text-[#1048AA] tracking-tight">
            404
          </h1>
          <h2 className="text-xl sm:text-2xl font-brand font-bold text-wb-ink-2">
            Circuit Trace Disconnected
          </h2>
        </div>

        <p className="text-xs sm:text-sm text-wb-ink-2 leading-relaxed font-key">
          The requested path could not be resolved. Return to the main Circuitron
          engineering workspace or explore our hardware domains.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
          <Link to="/" className="wb-btn wb-btn-primary">
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>

          <Link to="/domains" className="wb-btn wb-btn-secondary">
            <Compass className="w-4 h-4 text-wb-orange" />
            <span>Explore Domains</span>
          </Link>
        </div>

        <div className="pt-6 border-t border-wb-line text-[11px] font-key text-wb-ink-3">
          CIRCUITRON · RVSCET JAMSHEDPUR
        </div>
      </div>
    </div>
  );
}
