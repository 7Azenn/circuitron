import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";

export default function LightboxModal({
  item,
  items = [],
  currentIndex,
  onClose,
  onPrev,
  onNext,
}) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && onPrev) onPrev();
      if (e.key === "ArrowRight" && onNext) onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose, onPrev, onNext]);

  if (!item) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-wb-ink/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.96, opacity: 0, y: 10 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.96, opacity: 0, y: 10 }}
        transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-5xl w-full bg-white border border-wb-line rounded-2xl shadow-wb-panel flex flex-col max-h-[94vh] overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-wb-line bg-wb-bench text-xs font-key text-wb-ink-3">
          <div className="flex items-center gap-3">
            <span className="text-wb-orange font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-wb-orange" />
              CIRCUITRON ARCHIVE
            </span>
            <span>·</span>
            <span>
              {currentIndex + 1} OF {items.length}
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-wb-ink hover:text-wb-orange bg-white rounded-lg border border-wb-line transition-colors"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex-1 bg-wb-bench flex items-center justify-center p-3 sm:p-6 min-h-[320px] overflow-hidden">
          <img
            src={item.src}
            alt={item.alt || item.title}
            className="relative z-10 max-h-[64vh] sm:max-h-[72vh] w-auto max-w-full object-contain mx-auto rounded-xl shadow-wb-sm"
          />

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={onPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white hover:bg-wb-orange hover:text-white border border-wb-line text-wb-ink transition-all z-20 shadow-wb-sm"
                aria-label="Previous photograph"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={onNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white hover:bg-wb-orange hover:text-white border border-wb-line text-wb-ink transition-all z-20 shadow-wb-sm"
                aria-label="Next photograph"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>

        <div className="p-4 sm:p-5 bg-white border-t border-wb-line space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-brand font-bold text-base sm:text-lg text-[#1048AA]">
              {item.title}
            </h3>
            <span className="px-2.5 py-0.5 text-[11px] font-key rounded-full bg-[#E8EFFA] text-wb-orange border border-wb-orange/30 font-semibold">
              {item.category}
            </span>
          </div>

          {item.description && (
            <p className="text-xs sm:text-sm text-wb-ink-2 leading-relaxed">
              {item.description}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-4 pt-2 text-[11px] font-key text-wb-ink-3 border-t border-wb-line">
            {item.date && (
              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-wb-orange" />
                <span>{item.date}</span>
              </span>
            )}
            {item.location && (
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-wb-orange" />
                <span>{item.location}</span>
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
