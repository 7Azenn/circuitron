import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

const ROBOT_SHOWCASE_CARDS = [
  {
    id: "dog",
    title: "Robot dog",
    description: "Twelve servos. It walks and wags its tail.",
    actionLabel: "Walking",
    image: "/assets/showcase/robot-dog.webp",
    video: "/assets/showcase/robot-dog.mp4",
    alt: "Robot dog built with servos and Arduino",
    presetParts: ["arduino-uno", "servo", "hcsr04", "battery"],
    presetName: "Quadruped Robot Dog Kit",
  },
  {
    id: "mars",
    title: "Mars rover",
    description: "Four mecanum wheels, a robot arm and a camera mast.",
    actionLabel: "Driving Forward",
    image: "/assets/showcase/mars-rover.webp",
    video: "/assets/showcase/mars-rover.mp4",
    alt: "Mars rover with mecanum wheels, robot arm, and camera mast",
    presetParts: ["arduino-uno", "motor-driver", "dc-motor", "servo", "hcsr04"],
    presetName: "Mars Rover Kit",
  },
  {
    id: "humanoid",
    title: "Humanoid robot",
    description: "18 servos and an IMU. It walks and waves.",
    actionLabel: "Arms & Legs",
    image: "/assets/showcase/humanoid-robot.webp",
    video: "/assets/showcase/humanoid-robot.mp4",
    alt: "Bipedal humanoid robot with servo limbs and sensor visor",
    presetParts: ["esp32", "servo", "hcsr04", "oled"],
    presetName: "Bipedal Humanoid Kit",
  },
  {
    id: "solarvision",
    title: "Solarvision rover",
    description: "A screen face and two arms that carry a ball.",
    actionLabel: "Rolling Ball",
    image: "/assets/showcase/solarvision-rover.webp",
    video: "/assets/showcase/solarvision-rover.mp4",
    alt: "Solarvision rover with display face and dual arms holding an orange ball",
    presetParts: ["arduino-uno", "oled", "dc-motor", "servo", "motor-driver"],
    presetName: "Solarvision Rover Kit",
  },
];

const REAL_PARTS_CARDS = [
  {
    id: "arduino-uno",
    name: "Arduino Uno",
    subtitle: "Runs your code",
    image: "/assets/parts/arduino-uno.webp",
    dot: "#3B82F6",
  },
  {
    id: "hcsr04",
    name: "Ultrasonic sensor",
    subtitle: "Measures distance",
    image: "/assets/parts/hcsr04.webp",
    dot: "#14B8A6",
  },
  {
    id: "servo",
    name: "SG90 servo",
    subtitle: "Turns to an angle",
    image: "/assets/parts/sg90-servo.webp",
    dot: "#14B8A6",
  },
  {
    id: "motor-driver",
    name: "L298N driver",
    subtitle: "Powers two motors",
    image: "/assets/parts/l298n-driver.webp",
    dot: "#EF4444",
  },
  {
    id: "dc-motor",
    name: "BO motor",
    subtitle: "Spins a wheel",
    image: "/assets/parts/bo-motor.webp",
    dot: "#22C55E",
  },
  {
    id: "ir-sensor",
    name: "IR sensor",
    subtitle: "Sees lines and obstacles",
    image: "/assets/parts/ir-sensor.webp",
    dot: "#14B8A6",
  },
  {
    id: "esp32",
    name: "ESP32",
    subtitle: "Another board for your code",
    image: "/assets/parts/esp32.webp",
    dot: "#3B82F6",
  },
  {
    id: "dht22",
    name: "DHT11 sensor",
    subtitle: "Reads heat and humidity",
    image: "/assets/parts/dht11-sensor.webp",
    dot: "#14B8A6",
  },
];

function RobotShowcaseCard({ card, index, isTouched, onTouchActivate, onOpenLab }) {
  const shouldReduceMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const justActivatedTouchRef = useRef(false);
  const videoRef = useRef(null);

  const isActive = hovered || isTouched;

  useEffect(() => {
    const vid = videoRef.current;
    if (!vid || shouldReduceMotion) return;
    if (isActive) {
      vid.currentTime = 0;
      const playPromise = vid.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {});
      }
    } else {
      vid.pause();
    }
  }, [isActive, shouldReduceMotion]);

  const handlePointerMove = (e) => {
    if (shouldReduceMotion || e.pointerType === "touch") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 8).toFixed(2)),
      ry: Number((px * 9).toFixed(2)),
    });
  };

  const resetPointer = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const handleCardClick = () => {
    // On touch devices, first tap triggers the robot animation; second tap opens Lab
    if (justActivatedTouchRef.current) {
      justActivatedTouchRef.current = false;
      return;
    }
    onOpenLab(card);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      style={{
        perspective: 900,
      }}
    >
      <motion.div
        role="button"
        tabIndex={0}
        onPointerDown={(e) => {
          if (e.pointerType === "touch" && !isTouched) {
            justActivatedTouchRef.current = true;
            onTouchActivate(card.id);
          } else {
            justActivatedTouchRef.current = false;
          }
        }}
        onPointerEnter={(e) => {
          if (e.pointerType !== "touch") setHovered(true);
        }}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetPointer}
        onClick={handleCardClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenLab(card);
          }
        }}
        animate={{
          y: isActive && !shouldReduceMotion ? -6 : 0,
          rotateX: shouldReduceMotion ? 0 : tilt.rx,
          rotateY: shouldReduceMotion ? 0 : tilt.ry,
        }}
        whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
        className={`group relative flex flex-col justify-between overflow-hidden rounded-[22px] border bg-white transition-colors duration-300 cursor-pointer select-none ${
          isActive
            ? "border-[#1048AA] shadow-[0_20px_42px_-12px_rgba(16,72,170,0.22)]"
            : "border-wb-line shadow-wb-sm"
        }`}
      >
        {/* Interactive Stage Area */}
        <div className="relative h-[300px] sm:h-[340px] w-full bg-white p-4 flex items-center justify-center overflow-hidden">
          {/* Soft ambient halo */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute h-44 w-44 rounded-full bg-wb-orange/10 blur-2xl transition-all duration-500 ${
              isActive ? "scale-125 opacity-100" : "scale-75 opacity-0"
            }`}
          />

          {/* Touch pulse ring */}
          {isActive && !shouldReduceMotion && (
            <motion.span
              aria-hidden="true"
              initial={{ scale: 0.72, opacity: 0.55 }}
              animate={{ scale: 1.28, opacity: 0 }}
              transition={{ duration: 1.15, repeat: Infinity, ease: "easeOut" }}
              className="pointer-events-none absolute h-44 w-44 rounded-full border border-wb-orange/45"
            />
          )}

          {/* Static Studio Poster Image */}
          <img
            src={card.image}
            alt={card.alt}
            loading="lazy"
            className={`relative z-10 max-h-full max-w-full object-contain mix-blend-multiply transition-opacity duration-200 ${
              isActive && !shouldReduceMotion ? "opacity-0" : "opacity-100"
            }`}
          />

          {/* Live MP4 Animation Layer (plays on touch & hover) */}
          <video
            ref={videoRef}
            src={card.video}
            poster={card.image}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`${card.title} — ${card.actionLabel} animation`}
            className={`pointer-events-none absolute inset-0 z-10 h-full w-full object-contain p-2 mix-blend-multiply transition-opacity duration-200 ${
              isActive && !shouldReduceMotion ? "opacity-100" : "opacity-0"
            }`}
          />

          {/* Subtle status badge hint */}
          <span
            className={`pointer-events-none absolute top-3 right-3 z-20 rounded-full border border-wb-orange/35 bg-white/95 px-2.5 py-0.5 font-key text-[10px] font-semibold text-wb-orange shadow-xs transition-all duration-200 ${
              isActive ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-1"
            }`}
          >
            {isTouched ? `${card.actionLabel} · Tap again` : `${card.actionLabel} · Lab`}
          </span>
        </div>

        {/* Footer Info */}
        <div className="relative z-10 border-t border-wb-line/70 px-5 py-4 flex items-start justify-between gap-3 bg-white">
          <div>
            <h3
              className={`font-ui text-[15px] font-bold transition-colors ${
                isActive ? "text-wb-orange" : "text-[#1048AA]"
              }`}
            >
              {card.title}
            </h3>
            <p className="mt-1 text-[12.5px] leading-snug text-wb-ink-3">
              {card.description}
            </p>
          </div>
          <ArrowUpRight
            className={`w-4 h-4 shrink-0 mt-0.5 text-wb-orange transition-transform duration-300 ${
              isActive ? "translate-x-0.5 -translate-y-0.5 scale-110" : ""
            }`}
          />
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function ShowcaseCatalogSection() {
  const [toast, setToast] = useState(null);
  const [touchedId, setTouchedId] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const jumpToLab = () => {
    const el = document.getElementById("lab-workspace");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const enqueueOrDispatch = (type, detail) => {
    if (window.__circuitronLabReady) {
      window.dispatchEvent(new CustomEvent(type, { detail }));
    } else {
      window.__circuitronLabQueue = window.__circuitronLabQueue || [];
      window.__circuitronLabQueue.push({ type, detail });
    }
  };

  const handleLoadRobotPreset = (card) => {
    setTouchedId(null);
    enqueueOrDispatch("circuitron:load-lab-preset", {
      parts: card.presetParts,
      label: card.presetName,
    });
    setToast(`Loaded ${card.title} components into Circuitron Lab`);
    jumpToLab();
  };

  const handleAddRealPart = (part) => {
    enqueueOrDispatch("circuitron:add-lab-part", {
      typeId: part.id,
      label: part.name,
    });
    setToast(`Added ${part.name} to Circuitron Lab`);
  };

  return (
    <>
      {/* SECTION A — ROBOTS MADE IN CIRCUITRON */}
      <section
        id="robots-showcase"
        className="bg-transparent py-20 sm:py-24 border-b border-wb-line scroll-mt-[76px]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="text-center max-w-2xl mx-auto"
          >
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block mb-2.5">
              04 / Robots made in Circuitron
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA]"
              style={{
                fontSize: "clamp(30px, 4vw, 52px)",
                lineHeight: 1.06,
                letterSpacing: "-0.04em",
              }}
            >
              Robots made in Circuitron
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#12161C]">
              Open your lab workspace and build your own.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ROBOT_SHOWCASE_CARDS.map((card, idx) => (
              <RobotShowcaseCard
                key={card.id}
                card={card}
                index={idx}
                isTouched={touchedId === card.id}
                onTouchActivate={(id) => setTouchedId(id)}
                onOpenLab={handleLoadRobotPreset}
              />
            ))}
          </div>
        </div>
      </section>

      {/* SECTION B — REAL PARTS, READY TO USE */}
      <section
        id="real-parts"
        className="bg-transparent py-20 sm:py-24 border-b border-wb-line scroll-mt-[76px]"
      >
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <span className="font-key text-xs text-wb-ink-3 uppercase tracking-wider block mb-2.5">
              05 / Real parts, ready to use
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA]"
              style={{
                fontSize: "clamp(30px, 4vw, 52px)",
                lineHeight: 1.06,
                letterSpacing: "-0.04em",
              }}
            >
              Real parts, ready to use
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] text-[#12161C]">
              Click a part and it&apos;s added to your robot. There are also OLED
              screens, LEDs, buzzers and more.
            </p>
          </div>

          <div
            className="mt-12 rounded-[28px] border border-wb-line bg-white p-5 sm:p-8 lg:p-10 shadow-wb-panel"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(16,72,170,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,72,170,0.06) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
              {REAL_PARTS_CARDS.map((part) => (
                <motion.button
                  key={part.id}
                  type="button"
                  whileHover={shouldReduceMotion ? undefined : { y: -4 }}
                  whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                  onClick={() => handleAddRealPart(part)}
                  className="group flex flex-col items-center text-center focus:outline-none cursor-pointer"
                >
                  <div className="relative h-[165px] w-full flex items-center justify-center p-2 transition-transform duration-300 group-hover:-translate-y-1.5">
                    <img
                      src={part.image}
                      alt={part.name}
                      loading="lazy"
                      className="max-h-full max-w-[200px] object-contain drop-shadow-sm"
                    />
                  </div>

                  <div className="mt-2 inline-flex flex-col items-center rounded-full border border-wb-line bg-[#F0F5F7] px-5 py-2 shadow-sm transition-all group-hover:border-[#1048AA] group-hover:shadow-md">
                    <div className="flex items-center gap-1.5 text-[13px] font-bold text-wb-ink">
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{ backgroundColor: part.dot }}
                      />
                      <span>{part.name}</span>
                    </div>
                    <span className="text-[11px] text-wb-ink-3 mt-0.5">
                      {part.subtitle}
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            {toast && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={jumpToLab}
                  className="inline-flex items-center gap-2 rounded-full border border-wb-orange/40 bg-white px-4 py-2 text-[12.5px] font-semibold text-wb-ink shadow-sm hover:border-wb-orange cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#22A653]" />
                  <span>{toast}</span>
                  <span className="text-wb-orange flex items-center gap-0.5">
                    Open Circuitron Lab <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
