import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, MapPin, ArrowRight, ArrowUpRight } from "lucide-react";
import { completedActivities, upcomingActivities } from "../../data/activities";
import { galleryItems } from "../../data/gallery";
import LightboxModal from "../LightboxModal";

export default function ActivitiesSection() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);
  const [photoIdx, setPhotoIdx] = useState(0);
  const shouldReduceMotion = useReducedMotion();

  const editorialPhotos = galleryItems.slice(0, 6);

  return (
    <section
      id="activities"
      className="py-20 sm:py-28 border-b border-wb-line bg-[#DAE5EA] scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              11 / Activities and Workshops
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.04]"
              style={{ fontSize: "clamp(30px, 4vw, 48px)" }}
            >
              Learning beyond <br />
              the classroom.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Hands-on workshops, technical sessions, IoT experiments, robotics
              demonstrations, and weekly hardware clinics conducted by
              Circuitron at RVSCET.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link to="/activities" className="wb-btn wb-btn-secondary text-xs py-2.5 px-4">
              <span>All Activities</span>
              <ArrowRight className="w-4 h-4 text-wb-orange" />
            </Link>
            <Link to="/gallery" className="wb-btn wb-btn-secondary text-xs py-2.5 px-4">
              <span>Full Photo Archive</span>
              <ArrowUpRight className="w-4 h-4 text-wb-orange" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 space-y-4">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              Verified Club Activities &amp; Workshops
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {completedActivities.slice(0, 4).map((act, idx) => (
                <motion.div
                  key={act.id}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.4,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.05, 0.2),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="wb-panel p-4 flex flex-col justify-between space-y-3 hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <div className="space-y-3">
                    <div className="h-40 rounded-xl bg-wb-bench border border-wb-line flex items-center justify-center p-2 overflow-hidden">
                      <img
                        src={act.image}
                        alt={act.title}
                        loading="lazy"
                        className="max-h-full max-w-full object-contain rounded-lg"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2 text-[10px] font-key">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#E8EFFA] text-[#1048AA] font-semibold">
                        {act.badge}
                      </span>
                      <span className="text-wb-ink-3">{act.date}</span>
                    </div>
                    <h3 className="font-brand font-bold text-base text-[#1048AA] tracking-[-0.025em]">
                      {act.title}
                    </h3>
                    <p className="text-xs text-wb-ink-2 leading-relaxed line-clamp-3">
                      {act.description}
                    </p>
                  </div>
                  <div className="pt-2 border-t border-wb-line font-key text-[10px] text-wb-ink-3 flex items-center gap-1.5">
                    <MapPin className="w-3 h-3 text-wb-orange shrink-0" />
                    <span className="truncate">{act.venue}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-4 space-y-4">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block">
              Standing Lab Clinics
            </span>
            <div className="space-y-4">
              {upcomingActivities.map((up) => (
                <div key={up.id} className="wb-panel p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 font-key text-[10px]">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E8EFFA] text-wb-orange font-semibold">
                      {up.badge}
                    </span>
                    <span className="text-wb-ink-3">{up.status}</span>
                  </div>
                  <h3 className="font-brand font-bold text-lg text-[#1048AA] tracking-[-0.03em]">
                    {up.title}
                  </h3>
                  <div className="space-y-1 font-key text-xs text-wb-ink">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-wb-orange shrink-0" />
                      <span>{up.schedule}</span>
                    </div>
                    <div className="text-[11px] text-wb-ink-3">{up.venue}</div>
                  </div>
                  <p className="text-xs text-wb-ink-2 leading-relaxed">{up.description}</p>
                  <div className="pt-2 border-t border-wb-line font-key text-[11px] text-wb-green font-semibold">
                    {up.eligibility}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Editorial Image Gallery */}
        <div className="space-y-4 pt-4">
          <div className="flex items-center justify-between">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider">
              Editorial Lab &amp; Field Gallery
            </span>
            <span className="font-key text-[11px] text-wb-ink-3">
              Click any photograph to inspect
            </span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {editorialPhotos.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSelectedPhoto(item);
                  setPhotoIdx(idx);
                }}
                className="group text-left wb-panel-flat overflow-hidden"
              >
                <div className="h-44 sm:h-52 bg-[#F6F9FB] flex items-center justify-center p-2 border-b border-wb-line">
                  <img
                    src={item.src}
                    alt={item.alt || item.title}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain rounded-lg group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <div className="px-3.5 py-2.5 bg-white">
                  <div className="font-ui font-bold text-xs sm:text-sm text-wb-ink truncate group-hover:text-wb-orange transition-colors">
                    {item.title}
                  </div>
                  <div className="font-key text-[10px] text-wb-ink-3 mt-0.5">
                    {item.category} · {item.date}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {selectedPhoto && (
        <LightboxModal
          item={selectedPhoto}
          items={editorialPhotos}
          currentIndex={photoIdx}
          onClose={() => setSelectedPhoto(null)}
          onPrev={() => {
            const next = (photoIdx - 1 + editorialPhotos.length) % editorialPhotos.length;
            setPhotoIdx(next);
            setSelectedPhoto(editorialPhotos[next]);
          }}
          onNext={() => {
            const next = (photoIdx + 1) % editorialPhotos.length;
            setPhotoIdx(next);
            setSelectedPhoto(editorialPhotos[next]);
          }}
        />
      )}
    </section>
  );
}
