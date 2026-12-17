import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence, useScroll, useSpring, useReducedMotion } from "framer-motion";
import { Menu, X, ArrowUpRight, UserPlus } from "lucide-react";
import { scrollToSectionId } from "./ScrollToTop";

const NAV_ITEMS = [
  { name: "Home", sectionId: "home", route: "/" },
  { name: "About", sectionId: "about", route: "/about" },
  { name: "Explore", sectionId: "lab-workspace", route: "/domains" },
  { name: "Projects", sectionId: "projects", route: "/projects" },
  { name: "Gallery", sectionId: "gallery", route: "/gallery" },
  { name: "Team", sectionId: "team", route: "/team" },
  { name: "Contact", sectionId: "contact", route: "/contact" },
];

const SCROLL_ZONES = [
  { navId: "home", ids: ["home", "iot-workshop-notice"] },
  { navId: "about", ids: ["about"] },
  {
    navId: "lab-workspace",
    ids: ["lab-workspace", "why-circuitron", "robots-showcase", "real-parts", "simulate-it"],
  },
  { navId: "projects", ids: ["projects", "activities"] },
  { navId: "gallery", ids: ["gallery"] },
  { navId: "team", ids: ["team"] },
  { navId: "contact", ids: ["contact"] },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [inLabSection, setInLabSection] = useState(false);
  const headerRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const isHome = location.pathname === "/";

  useEffect(() => {
    const updateScrollState = () => {
      const y = window.scrollY;
      setScrolled(y > 12);

      if (!isHome) {
        setInLabSection(false);
        return;
      }

      const probe = y + 140;
      const docHeight = document.documentElement.scrollHeight;
      if (window.innerHeight + y >= docHeight - 40) {
        setActiveSection("contact");
        setInLabSection(false);
        return;
      }

      const labEl = document.getElementById("lab-workspace");
      if (labEl) {
        const labTop = labEl.getBoundingClientRect().top + y;
        const labBottom = labTop + labEl.offsetHeight;
        setInLabSection(probe >= labTop && probe < labBottom);
      } else {
        setInLabSection(false);
      }

      let current = "home";
      for (const zone of SCROLL_ZONES) {
        for (const id of zone.ids) {
          const el = document.getElementById(id);
          if (el) {
            const top = el.getBoundingClientRect().top + y;
            if (probe >= top) {
              current = zone.navId;
            }
          }
        }
      }
      setActiveSection(current);
    };

    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [isHome]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    const onPointerDown = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  const navigateOrScroll = (sectionId, activeNavId) => {
    setIsOpen(false);
    if (isHome) {
      if (sectionId === "home") {
        scrollToSectionId("home");
        setActiveSection("home");
        if (window.location.hash) {
          window.history.replaceState(null, "", "/");
        }
        return;
      }
      if (scrollToSectionId(sectionId)) {
        setActiveSection(activeNavId || sectionId);
        window.history.replaceState(null, "", `/#${sectionId}`);
        return;
      }
    }
    navigate(sectionId === "home" ? "/" : `/#${sectionId}`);
  };

  const handleNavClick = (e, item) => {
    e.preventDefault();
    navigateOrScroll(item.sectionId, item.sectionId);
  };

  const handleActionClick = (e, sectionId, navId) => {
    e.preventDefault();
    navigateOrScroll(sectionId, navId);
  };

  const isItemActive = (item) => {
    if (isHome) return activeSection === item.sectionId;
    if (item.route === "/") return location.pathname === "/";
    if (item.route === "/projects") {
      return (
        location.pathname.startsWith("/projects") ||
        location.pathname.startsWith("/activities") ||
        location.pathname.startsWith("/events") ||
        location.pathname.startsWith("/schedule")
      );
    }
    if (item.route === "/contact") {
      return (
        location.pathname.startsWith("/contact") ||
        location.pathname.startsWith("/join")
      );
    }
    return location.pathname.startsWith(item.route);
  };

  return (
    <motion.header
      ref={headerRef}
      initial={shouldReduceMotion ? false : { y: -8, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
      className={`sticky top-0 left-0 right-0 z-50 h-[76px] transition-colors duration-200 border-b relative ${
        scrolled
          ? "bg-[#DAE5EA]/92 backdrop-blur-md border-wb-line shadow-[0_1px_12px_rgba(18,22,28,0.06)]"
          : "bg-[#DAE5EA]/75 backdrop-blur-sm border-wb-line"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-3">
        {/* Left: Official SVG Logo + RVSCET Tag */}
        <Link
          to="/"
          onClick={(e) => handleNavClick(e, NAV_ITEMS[0])}
          className="flex items-center gap-2.5 group focus:outline-none shrink-0"
          aria-label="CIRCUITRON Homepage"
        >
          <img
            src="/circuitron-logo.svg"
            alt="Circuitron — IoT and Embedded System Club"
            className="h-9 sm:h-10 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-[1.02]"
          />
          <span className="hidden xl:inline-block pl-2.5 border-l border-wb-line font-ui text-[13px] font-medium text-[#12161C]/75">
            by RVSCET
          </span>
        </Link>

        {/* Center Navigation Links (Ordered top-to-bottom matching Home page flow) */}
        <nav
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
          aria-label="Primary Navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active = isItemActive(item);
            return (
              <a
                key={item.name}
                href={item.sectionId === "home" ? "/" : `/#${item.sectionId}`}
                onClick={(e) => handleNavClick(e, item)}
                aria-current={active ? "page" : undefined}
                className={`relative px-2.5 xl:px-3.5 py-2 rounded-full text-[14px] xl:text-[15px] font-ui font-medium whitespace-nowrap transition-colors ${
                  active
                    ? "text-[#1048AA] bg-white font-semibold shadow-wb-sm"
                    : "text-[#12161C] hover:text-[#1048AA] hover:bg-white/60"
                }`}
              >
                <span>{item.name}</span>
                {active && (
                  <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[#1048AA] align-middle" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Header Action Buttons + Mobile Menu Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/#contact"
            onClick={(e) => handleActionClick(e, "contact", "contact")}
            className={`hidden sm:inline-flex items-center justify-center px-4 py-2 rounded-full border-[1.5px] font-ui font-semibold text-sm whitespace-nowrap transition-all ${
              isHome && activeSection === "contact"
                ? "bg-white border-[#1048AA] text-[#1048AA] shadow-wb-sm"
                : "border-[#1048AA] bg-transparent text-[#1048AA] hover:bg-[#1048AA]/10"
            }`}
          >
            <span>Join Club</span>
          </a>

          <a
            href="/#lab-workspace"
            onClick={(e) => handleActionClick(e, "lab-workspace", "lab-workspace")}
            className={`hidden sm:inline-flex wb-btn wb-btn-primary py-2 px-4 xl:px-5 text-sm whitespace-nowrap ${
              inLabSection ? "ring-2 ring-[#1048AA]/35 ring-offset-2 ring-offset-[#DAE5EA]" : ""
            }`}
          >
            <span>Explore Lab</span>
            <ArrowUpRight className="w-4 h-4 stroke-[2.25]" />
          </a>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white border border-wb-line text-[#12161C] hover:border-[#1048AA] transition-colors focus:outline-none cursor-pointer"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden bg-[#DAE5EA] border-b border-wb-line shadow-wb-panel px-4 py-4 space-y-1.5"
          >
            {NAV_ITEMS.map((item, idx) => {
              const active = isItemActive(item);
              return (
                <a
                  key={item.name}
                  href={item.sectionId === "home" ? "/" : `/#${item.sectionId}`}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-ui font-medium transition-colors ${
                    active
                      ? "bg-[#1048AA] text-white font-bold"
                      : "bg-white/80 text-[#12161C] hover:bg-white hover:text-[#1048AA]"
                  }`}
                >
                  <span>{item.name}</span>
                  <span
                    className={`font-key text-xs ${
                      active ? "text-white/80" : "text-wb-ink-3"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                </a>
              );
            })}

            <div className="pt-2.5 border-t border-wb-line grid grid-cols-2 gap-2.5">
              <a
                href="/#contact"
                onClick={(e) => handleActionClick(e, "contact", "contact")}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border-[1.5px] border-[#1048AA] bg-white text-[#1048AA] font-ui font-semibold py-2.5 text-sm"
              >
                <UserPlus className="w-4 h-4" />
                <span>Join Club</span>
              </a>

              <a
                href="/#lab-workspace"
                onClick={(e) => handleActionClick(e, "lab-workspace", "lab-workspace")}
                className="wb-btn wb-btn-primary w-full justify-center py-2.5 text-sm"
              >
                <span>Explore Lab</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Subtle GPU-composited reading progress indicator */}
      {!shouldReduceMotion && (
        <motion.div
          aria-hidden="true"
          style={{ scaleX, transformOrigin: "0% 50%", willChange: "transform" }}
          className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] bg-[#1048AA]/85"
        />
      )}
    </motion.header>
  );
}
