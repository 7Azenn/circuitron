import React, { useRef } from "react";

/**
 * SpotlightCard — Cursor-tracking radial glow bento container.
 * Uses CSS variables directly on the DOM node to avoid React re-renders on mousemove.
 */
export default function SpotlightCard({
  children,
  className = "",
  spotlightColor = "rgba(0, 212, 255, 0.16)",
  onClick,
  as: Component = "div",
  ...rest
}) {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--spot-x", `${x}px`);
    el.style.setProperty("--spot-y", `${y}px`);
  };

  return (
    <Component
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onClick={onClick}
      className={`group relative overflow-hidden bg-[#071123]/80 backdrop-blur-xl border border-white/[0.09] hover:border-[#00d4ff]/45 transition-all duration-300 shadow-[0_14px_40px_-12px_rgba(0,0,0,0.65)] ${className}`}
      {...rest}
    >
      {/* Dynamic Cursor Spotlight Overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0"
        style={{
          background: `radial-gradient(480px circle at var(--spot-x, 50%) var(--spot-y, 50%), ${spotlightColor}, transparent 45%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col">{children}</div>
    </Component>
  );
}
