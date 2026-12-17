import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Box,
  Image as ImageIcon,
} from "lucide-react";
import RobotStage3D from "./RobotStage3D";

const MODELS_3D = [
  {
    id: "crawler",
    label: "Sensor Crawler",
    title: "Quadruped Sensor Crawler",
    subtitle: "Arduino UNO · OLED telemetry · HC-SR04 sonar · 4-leg servo drive",
    glow: "#00d4ff",
  },
  {
    id: "arm",
    label: "Robotic Arm",
    title: "4-DOF Articulated Manipulator",
    subtitle: "Arduino UNO turntable · 4x SG90 servos · dual-jaw precision gripper",
    glow: "#f59e0b",
  },
  {
    id: "humanoid",
    label: "Humanoid",
    title: "Bipedal Cyber Humanoid",
    subtitle: "Chest microcontroller shield · cyber visor · multi-axis servo limbs",
    glow: "#a855f7",
  },
];

const FIELD_PHOTOS = [
  {
    id: "smart-agro-rover",
    title: "Autonomous Agro-Rover",
    subtitle: "Solar-powered soil telemetry & GPS field navigation",
    tag: "Autonomous IoT",
    image: "/assets/gallery/smart-agro-rover-demonstration.webp",
    glow: "#00d4ff",
  },
  {
    id: "smart-helmet-safety",
    title: "IoT Smart Safety Helmet",
    subtitle: "Real-time crash impact SOS & wireless ignition interlock",
    tag: "Embedded Safety",
    image: "/assets/gallery/smart-helmet-iot-safety-presentation.webp",
    glow: "#38bdf8",
  },
  {
    id: "all-terrain-robo-racer",
    title: "All-Terrain Combat Racer",
    subtitle: "High-torque planetary drive built for extreme arenas",
    tag: "Robotics",
    image: "/assets/gallery/all-terrain-robo-race-championship.webp",
    glow: "#a855f7",
  },
  {
    id: "eco-clean-energy-model",
    title: "Eco Clean-Energy Grid",
    subtitle: "Hybrid solar-tracking microgrid & live power telemetry",
    tag: "Clean Energy",
    image: "/assets/gallery/eco-power-plant-clean-energy-model.webp",
    glow: "#10b981",
  },
];

export default function HeroVisualShowcase() {
  const [mode, setMode] = useState("3d"); // '3d' | 'photos'
  const [activeModel, setActiveModel] = useState("crawler");
  const [phase, setPhase] = useState("loading");
  const [rebuildKey, setRebuildKey] = useState(0);

  const [photoIdx, setPhotoIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const current3D = MODELS_3D.find((m) => m.id === activeModel) || MODELS_3D[0];
  const currentPhoto = FIELD_PHOTOS[photoIdx];
  const activeGlow = mode === "3d" ? current3D.glow : currentPhoto.glow;

  useEffect(() => {
    if (mode !== "photos" || isPaused) return;
    const timer = setInterval(() => {
      setPhotoIdx((prev) => (prev + 1) % FIELD_PHOTOS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [mode, isPaused]);

  // Automatic fallback if WebGL is disabled
  useEffect(() => {
    if (phase === "fallback") setMode("photos");
  }, [phase]);

  return (
    <div className="relative py-2 select-none">
      {/* Dynamic Ambient Color Aura matching Active 3D Robot / Build */}
      <motion.div
        aria-hidden="true"
        animate={{ backgroundColor: activeGlow }}
        transition={{ duration: 0.7 }}
        className="pointer-events-none absolute -inset-4 rounded-full opacity-15 blur-[95px]"
      />

      {/* Primary Sleek Spatial Frame */}
      <div className="relative rounded-[28px] overflow-hidden bg-[#050d1e]/90 backdrop-blur-2xl border border-white/[0.12] shadow-[0_30px_90px_rgba(0,0,0,0.85),0_0_40px_rgba(0,212,255,0.14)]">
        {/* Top Interactive Model & View Switcher */}
        <div className="px-3 sm:px-4 py-3 border-b border-white/[0.07] bg-[#040a18]/80 flex items-center justify-between gap-2 overflow-x-auto no-scrollbar">
          <div className="flex items-center gap-1.5">
            {MODELS_3D.map((item) => {
              const isSelected = mode === "3d" && activeModel === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setMode("3d");
                    setActiveModel(item.id);
                  }}
                  className={`relative px-3 py-1.5 rounded-full text-xs font-mono transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                    isSelected
                      ? "text-[#030914] font-bold"
                      : "text-steel-light hover:text-white bg-white/[0.04] border border-white/10"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="hero3DTab"
                      transition={{ type: "spring", stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[#00d4ff] shadow-[0_0_16px_rgba(0,212,255,0.55)]"
                    />
                  )}
                  <Box className="relative z-10 w-3 h-3" />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setMode("photos")}
              className={`relative px-3 py-1.5 rounded-full text-xs font-mono transition-colors whitespace-nowrap flex items-center gap-1.5 ${
                mode === "photos"
                  ? "text-[#030914] font-bold"
                  : "text-steel-light hover:text-white bg-white/[0.04] border border-white/10"
              }`}
            >
              {mode === "photos" && (
                <motion.span
                  layoutId="hero3DTab"
                  transition={{ type: "spring", stiffness: 420, damping: 32 }}
                  className="absolute inset-0 rounded-full bg-[#00d4ff] shadow-[0_0_16px_rgba(0,212,255,0.55)]"
                />
              )}
              <ImageIcon className="relative z-10 w-3 h-3" />
              <span className="relative z-10">Field Photos</span>
            </button>
          </div>
        </div>

        {/* Main 3D / Photo Display Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="relative h-[320px] xs:h-[360px] sm:h-[400px] md:h-[420px] bg-gradient-to-b from-[#030816] to-[#02050d] overflow-hidden group"
        >
          {/* Radial Studio Floor Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 70% 55% at 50% 62%, rgba(0, 212, 255, 0.14) 0%, transparent 72%)",
            }}
          />

          {mode === "3d" ? (
            <>
              <RobotStage3D
                model={activeModel}
                rebuildKey={rebuildKey}
                onPhase={setPhase}
                className="absolute inset-0 w-full h-full"
              />

              {/* Top-Left Subtle Live Indicator */}
              <div className="pointer-events-none absolute top-3 left-3 z-20 px-3 py-1 rounded-full bg-[#040a18]/80 backdrop-blur-md border border-white/15 text-[10px] sm:text-[11px] font-mono text-white flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse"
                  style={{ backgroundColor: current3D.glow }}
                />
                <span>Interactive 3D Lab</span>
              </div>

              {/* Top-Right Context Action: Reassemble Button or Physics Hint */}
              <div className="absolute top-3 right-3 z-20">
                {phase === "floating" || phase === "rebuilding" ? (
                  <button
                    type="button"
                    onClick={() => setRebuildKey((k) => k + 1)}
                    disabled={phase === "rebuilding"}
                    className="px-3.5 py-1.5 rounded-full bg-[#00d4ff] hover:bg-[#38e1ff] text-[#030914] font-mono text-[11px] font-bold shadow-[0_0_20px_rgba(0,212,255,0.6)] flex items-center gap-1.5 transition-all disabled:opacity-50"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{phase === "rebuilding" ? "Rebuilding..." : "Reassemble"}</span>
                  </button>
                ) : (
                  <div className="pointer-events-none px-3 py-1 rounded-full bg-[#040a18]/80 backdrop-blur-md border border-white/15 text-[10px] font-mono text-steel-light">
                    Drag to orbit · Click part to explode
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="relative w-full h-full flex items-center justify-center p-3 sm:p-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentPhoto.id}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.35 }}
                  className="absolute inset-0 flex items-center justify-center p-3 sm:p-5"
                >
                  <img
                    src={currentPhoto.image}
                    alt=""
                    aria-hidden="true"
                    className="absolute inset-0 w-full h-full object-cover blur-3xl opacity-25 scale-110 pointer-events-none"
                  />
                  <img
                    src={currentPhoto.image}
                    alt={currentPhoto.title}
                    className="relative z-10 max-h-full max-w-full object-contain mx-auto rounded-xl drop-shadow-[0_18px_45px_rgba(0,0,0,0.85)]"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute top-3 left-3 z-20">
                <span className="px-3 py-1 rounded-full text-[11px] font-mono font-semibold bg-[#040a18]/85 backdrop-blur-md border border-white/15 text-white flex items-center gap-1.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full animate-pulse"
                    style={{ backgroundColor: currentPhoto.glow }}
                  />
                  <span>{currentPhoto.tag}</span>
                </span>
              </div>

              <button
                type="button"
                onClick={() =>
                  setPhotoIdx((p) => (p - 1 + FIELD_PHOTOS.length) % FIELD_PHOTOS.length)
                }
                aria-label="Previous build photo"
                className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#040a18]/80 hover:bg-[#00d4ff] text-white hover:text-[#030914] border border-white/15 backdrop-blur-md transition-all shadow-lg"
              >
                <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
              </button>

              <button
                type="button"
                onClick={() => setPhotoIdx((p) => (p + 1) % FIELD_PHOTOS.length)}
                aria-label="Next build photo"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 p-2 rounded-full bg-[#040a18]/80 hover:bg-[#00d4ff] text-white hover:text-[#030914] border border-white/15 backdrop-blur-md transition-all shadow-lg"
              >
                <ChevronRight className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>
          )}
        </div>

        {/* Clean Sleek Caption Footer */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-white/[0.07] bg-[#040a18]/90 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-sm sm:text-lg text-white truncate">
              {mode === "3d" ? current3D.title : currentPhoto.title}
            </h3>
            <p className="text-[11px] sm:text-xs text-steel-light truncate font-mono">
              {mode === "3d" ? current3D.subtitle : currentPhoto.subtitle}
            </p>
          </div>

          <Link
            to="/projects"
            className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/[0.06] hover:bg-[#00d4ff] text-white hover:text-[#030914] border border-white/15 hover:border-[#00d4ff] font-display font-semibold text-xs transition-all"
          >
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5 stroke-[2.5]" />
          </Link>
        </div>
      </div>
    </div>
  );
}
