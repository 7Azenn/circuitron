import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { galleryItems, galleryCategories } from "../../data/gallery";
import LightboxModal from "../LightboxModal";

export default function GalleryGlimpseSection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const matchingItems =
    activeCategory === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeCategory);

  const glimpsePhotos = matchingItems.slice(0, 6);

  return (
    <section
      id="gallery"
      className="py-20 sm:py-24 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              07 / Photographic Archive · Glimpses
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.04]"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              Moments from the <br />
              lab &amp; arena.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Glimpses from our photographic archive documenting robotics
              competitions, hardware workshops, exhibitions, and award ceremonies
              at RVSCET.
            </p>
          </div>

          <Link
            to="/gallery"
            className="wb-btn wb-btn-secondary self-start md:self-auto shrink-0 text-xs py-2.5 px-4"
          >
            <span>Full Photographic Archive ({galleryItems.length})</span>
            <ArrowUpRight className="w-4 h-4 text-wb-orange" />
          </Link>
        </div>

        {/* Category Filter Pills + Counter */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {galleryCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-key border transition-colors whitespace-nowrap cursor-pointer ${
                  activeCategory === cat
                    ? "bg-wb-orange text-white border-wb-orange font-bold"
                    : "bg-white border-wb-line text-wb-ink-2 hover:text-wb-ink hover:border-wb-orange/50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <span className="font-key text-[11px] text-wb-ink-3 shrink-0">
            Showing {glimpsePhotos.length} of {matchingItems.length} glimpses · Click to inspect
          </span>
        </div>

        {/* Glimpse Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {glimpsePhotos.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{
                duration: 0.38,
                delay: shouldReduceMotion ? 0 : Math.min(idx * 0.04, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              onClick={() => {
                setSelectedPhoto(item);
                setPhotoIdx(idx);
              }}
              className="group text-left wb-panel-flat overflow-hidden flex flex-col cursor-pointer"
            >
              <div className="relative h-52 sm:h-56 bg-[#F6F9FB] flex items-center justify-center p-2.5 border-b border-wb-line overflow-hidden">
                <img
                  src={item.src}
                  alt=""
                  aria-hidden="true"
                  className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-15 scale-110 pointer-events-none"
                />
                <img
                  src={item.src}
                  alt={item.alt || item.title}
                  loading="lazy"
                  className="relative z-10 max-h-full max-w-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300"
                />
                <span className="absolute top-3 left-3 z-20 px-2.5 py-0.5 rounded-full text-[10px] font-key bg-white/95 border border-wb-orange/35 text-wb-orange font-semibold shadow-sm">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 z-20 p-1.5 rounded-lg bg-white/95 border border-wb-line text-wb-ink-2 group-hover:text-wb-orange group-hover:border-wb-orange/40 transition-colors shadow-sm">
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
              <div className="p-4 bg-white flex-1 flex flex-col justify-between gap-1.5">
                <div className="font-ui font-bold text-sm text-[#1048AA] truncate group-hover:text-wb-orange transition-colors">
                  {item.title}
                </div>
                <div className="font-key text-[10.5px] text-wb-ink-3 flex items-center justify-between gap-2">
                  <span>{item.date}</span>
                  <span className="truncate text-wb-ink-2">{item.location}</span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {selectedPhoto && (
        <LightboxModal
          item={selectedPhoto}
          items={glimpsePhotos}
          currentIndex={photoIdx}
          onClose={() => setSelectedPhoto(null)}
          onPrev={() => {
            const next = (photoIdx - 1 + glimpsePhotos.length) % glimpsePhotos.length;
            setPhotoIdx(next);
            setSelectedPhoto(glimpsePhotos[next]);
          }}
          onNext={() => {
            const next = (photoIdx + 1) % glimpsePhotos.length;
            setPhotoIdx(next);
            setSelectedPhoto(glimpsePhotos[next]);
          }}
        />
      )}
    </section>
  );
}
