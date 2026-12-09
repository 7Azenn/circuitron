import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cpu, Sparkles, ArrowUpRight, Zap, Activity } from "lucide-react";
import { Link } from "react-router-dom";

const CHIPS = [
  {
    id: "stm32",
    code: "STM32F401CCU6",
    shortCode: "STM32F4",
    family: "ARM Cortex-M4",
    frequency: "84 MHz",
    flash: "256 KB Flash / 64 KB SRAM",
    peripherals: "DMA, Hardware FPU, 12-bit ADC, USB OTG, SPI/I2C/UART",
    pins: ["PA0·ADC", "PB6·I2C1", "PA5·SPI1", "PA9·UART", "SWDIO", "3V3·VDD"],
    tagline: "The High-Performance Embedded Brain",
    application: "Autonomous Flight Controllers & Precision Motion Systems",
    voltage: "3.3V Logic",
    package: "UFQFPN-48",
    color: "#00d4ff",
  },
  {
    id: "esp32",
    code: "ESP32-S3-WROOM-1",
    shortCode: "ESP32-S3",
    family: "Dual-Core Xtensa LX7",
    frequency: "240 MHz",
    flash: "8 MB Flash / 512 KB SRAM + 2MB PSRAM",
    peripherals: "Wi-Fi 802.11 b/g/n, BLE 5.0 Mesh, AI Vector Instructions",
    pins: ["RF·2.4G", "GPIO10·SPI", "USB·D+", "TX0·UART", "PWM·CH4", "EN·RST"],
    tagline: "The Connected IoT Supercluster",
    application: "Autonomous Agro-Rover Cloud Telemetry & Smart City Grids",
    voltage: "3.0V – 3.6V",
    package: "SMD-44 Module",
    color: "#10b981",
  },
  {
    id: "rp2040",
    code: "RP2040 DUAL-CORE",
    shortCode: "RP2040",
    family: "Dual ARM Cortex-M0+",
    frequency: "133 MHz",
    flash: "External QSPI up to 16 MB",
    peripherals: "8x Programmable I/O (PIO) State Machines, 2x SPI, 2x I2C",
    pins: ["PIO0·SM", "PIO1·SM", "QSPI·CLK", "ADC0·IN", "SWCLK", "1V1·CORE"],
    tagline: "Custom Silicon Protocol Generator",
    application: "High-Speed Logic Analyzers & Custom Stepper Step-Generators",
    voltage: "1.8V – 3.3V",
    package: "QFN-56",
    color: "#f59e0b",
  },
  {
    id: "lora",
    code: "SEMTECH SX1278",
    shortCode: "SX1278 RF",
    family: "Long-Range RF Transceiver",
    frequency: "433 / 868 MHz",
    flash: "Hardware Packet FIFO (256B)",
    peripherals: "+20 dBm RF Output, -148 dBm Sensitivity, FSK/GFSK/LoRa",
    pins: ["ANT·RFO", "NSS·CS", "MOSI", "MISO", "SCK·BUS", "DIO0·IRQ"],
    tagline: "10km Non-Line-of-Sight Wireless Telemetry",
    application: "Agricultural Remote Soil Nodes & Emergency Beacons",
    voltage: "1.8V – 3.7V",
    package: "SMD-16 Module",
    color: "#a855f7",
  },
  {
    id: "drv8833",
    code: "TI DRV8833",
    shortCode: "DRV8833",
    family: "Dual H-Bridge Motor Driver",
    frequency: "50 kHz PWM",
    flash: "Integrated Flywheel Diodes",
    peripherals: "Dual 1.5A Continuous (2A Peak), Overcurrent & Thermal Trip",
    pins: ["AIN1·PWM", "AIN2·PWM", "AOUT1", "AOUT2", "VM·10V", "nFAULT"],
    tagline: "High-Torque Physical Actuation",
    application: "Combat Battlebots & Differential Drive Chassis",
    voltage: "2.7V – 10.8V",
    package: "TSSOP-16 PowerPAD",
    color: "#ef4444",
  },
  {
    id: "mpu6050",
    code: "INVENSENSE MPU-6050",
    shortCode: "MPU-6050",
    family: "6-Axis Motion Tracking DMP",
    frequency: "400 kHz I2C",
    flash: "Internal 1024-byte FIFO",
    peripherals: "3-Axis Gyro (±2000°/s) + 3-Axis Accel (±16g), Digital Motion Processor",
    pins: ["SCL·400K", "SDA·BUS", "XDA·AUX", "INT·DMP", "AD0·ADDR", "VLOGIC"],
    tagline: "Inertial Orientation & Crash Sense",
    application: "IoT Smart Safety Helmets & Self-Balancing Inverted Pendulums",
    voltage: "2.37V – 3.46V",
    package: "QFN-24",
    color: "#38bdf8",
  },
];

function InteractiveChipDie({ chip }) {
  return (
    <div className="relative rounded-2xl bg-[#030916]/90 border border-white/10 p-4 flex flex-col sm:flex-row items-center gap-5 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background: `radial-gradient(circle at 25% 50%, ${chip.color}35, transparent 60%)`,
        }}
      />

      {/* Animated SVG IC Die */}
      <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
        <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible">
          {/* Top Pins */}
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={`top-${i}`}>
              <rect
                x={36 + i * 16}
                y={10}
                width={6}
                height={18}
                rx={1.5}
                fill={i % 2 === 0 ? chip.color : "#475569"}
                opacity={i % 2 === 0 ? 0.9 : 0.45}
              />
              {i % 2 === 0 && (
                <motion.circle
                  cx={39 + i * 16}
                  cy={24}
                  r={2}
                  fill="#ffffff"
                  initial={{ opacity: 0.2, cy: 24 }}
                  animate={{ opacity: [0.2, 1, 0.2], cy: [24, 12, 24] }}
                  transition={{ duration: 1.8, delay: i * 0.2, repeat: Infinity }}
                />
              )}
            </g>
          ))}
          {/* Bottom Pins */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`bot-${i}`}
              x={36 + i * 16}
              y={112}
              width={6}
              height={18}
              rx={1.5}
              fill={i % 2 === 1 ? chip.color : "#475569"}
              opacity={i % 2 === 1 ? 0.9 : 0.45}
            />
          ))}
          {/* Left Pins */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`left-${i}`}
              x={10}
              y={36 + i * 16}
              width={18}
              height={6}
              rx={1.5}
              fill={i === 1 || i === 3 ? chip.color : "#475569"}
              opacity={i === 1 || i === 3 ? 0.9 : 0.45}
            />
          ))}
          {/* Right Pins */}
          {[0, 1, 2, 3, 4].map((i) => (
            <rect
              key={`right-${i}`}
              x={112}
              y={36 + i * 16}
              width={18}
              height={6}
              rx={1.5}
              fill={i === 0 || i === 2 || i === 4 ? chip.color : "#475569"}
              opacity={i === 0 || i === 2 || i === 4 ? 0.9 : 0.45}
            />
          ))}

          {/* Silicon Package Body */}
          <rect
            x="28"
            y="28"
            width="84"
            height="84"
            rx="10"
            fill="#071225"
            stroke={chip.color}
            strokeWidth="2"
          />
          <rect
            x="35"
            y="35"
            width="70"
            height="70"
            rx="6"
            fill="#030713"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1"
          />
          {/* Pin 1 Marker */}
          <circle cx="38" cy="38" r="2.5" fill={chip.color} />

          {/* Internal Die Core Trace */}
          <motion.rect
            x="48"
            y="48"
            width="44"
            height="44"
            rx="4"
            fill={`${chip.color}18`}
            stroke={chip.color}
            strokeWidth="1.2"
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
          <text
            x="70"
            y="68"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="9"
            fontWeight="700"
            fontFamily="monospace"
          >
            {chip.shortCode}
          </text>
          <text
            x="70"
            y="81"
            textAnchor="middle"
            fill={chip.color}
            fontSize="7"
            fontFamily="monospace"
          >
            {chip.frequency}
          </text>
        </svg>
      </div>

      {/* Live Pin Matrix & Bus Assignment */}
      <div className="flex-1 w-full space-y-2.5 relative z-10">
        <div className="flex items-center justify-between text-[10px] font-mono">
          <span className="text-white/50 uppercase tracking-wider flex items-center gap-1.5">
            <Activity className="w-3 h-3" style={{ color: chip.color }} />
            <span>ACTIVE PINOUT MATRIX</span>
          </span>
          <span style={{ color: chip.color }} className="font-bold">
            {chip.package}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
          {chip.pins.map((pin) => (
            <div
              key={pin}
              className="px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] font-mono text-[10px] text-white flex items-center gap-1.5"
            >
              <span
                className="w-1.5 h-1.5 rounded-full shrink-0"
                style={{ backgroundColor: chip.color, boxShadow: `0 0 6px ${chip.color}` }}
              />
              <span className="truncate">{pin}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SiliconArsenal() {
  const [activeChipId, setActiveChipId] = useState("stm32");
  const activeChip = CHIPS.find((c) => c.id === activeChipId) || CHIPS[0];

  return (
    <section className="py-16 sm:py-28 border-b border-white/[0.08] relative overflow-hidden bg-gradient-to-b from-transparent via-[#061124]/45 to-transparent">
      {/* Background Cyber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-cyan/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan/10 border border-cyan/30 text-xs font-mono text-cyan mb-3">
              <Sparkles className="w-3.5 h-3.5 text-cyan animate-pulse" />
              <span>THE HARDWARE STACK</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight">
              The Silicon{" "}
              <span className="text-gradient-electric">Arsenal.</span>
            </h2>
            <p className="text-steel-light text-sm sm:text-base max-w-xl mt-2 font-light">
              No toy block-coding here. Circuitron engineers write bare-metal C registers, route multi-layer KiCad PCBs, and debug real industrial silicon.
            </p>
          </div>

          <div className="text-xs font-mono text-steel-light shrink-0 flex items-center gap-2">
            <Zap className="w-3.5 h-3.5 text-cyan" />
            <span>
              <strong className="text-cyan">6 ARCHITECTURES</strong> // LAB ACCREDITED
            </span>
          </div>
        </div>

        {/* Interactive Chip Switcher & Holographic Specs View */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          {/* Left: Chip Selector Grid (5 cols) */}
          <div className="lg:col-span-5 grid grid-cols-2 lg:grid-cols-1 gap-2.5">
            {CHIPS.map((chip) => {
              const isSelected = chip.id === activeChipId;
              return (
                <button
                  key={chip.id}
                  type="button"
                  onClick={() => setActiveChipId(chip.id)}
                  className={`p-3.5 sm:p-4 rounded-2xl text-left border transition-all duration-300 relative group overflow-hidden ${
                    isSelected
                      ? "bg-[#081933] border-[#00d4ff]/65 shadow-[0_0_25px_rgba(0,212,255,0.22)]"
                      : "bg-[#050c18]/80 hover:bg-[#071324] border-white/10 hover:border-white/20"
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="siliconActiveBar"
                      className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full"
                      style={{ backgroundColor: chip.color, boxShadow: `0 0 12px ${chip.color}` }}
                    />
                  )}

                  <div className="flex items-center justify-between gap-2 pl-1">
                    <span className="font-mono text-xs font-bold text-white group-hover:text-cyan transition-colors truncate">
                      {chip.code}
                    </span>
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0 transition-all"
                      style={{
                        backgroundColor: chip.color,
                        boxShadow: isSelected ? `0 0 10px ${chip.color}` : "none",
                      }}
                    />
                  </div>

                  <div className="mt-1 pl-1 flex items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono text-steel-light">
                    <span className="truncate">{chip.family}</span>
                    <span className="text-cyan font-semibold shrink-0">{chip.frequency}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right: Holographic Silicon Inspector HUD (7 cols) */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeChip.id}
                initial={{ opacity: 0, y: 10, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.985 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="p-5 sm:p-8 rounded-3xl glass-card-interactive border-cyan/40 shadow-[0_20px_60px_rgba(0,0,0,0.8),0_0_40px_rgba(0,212,255,0.15)] space-y-5 relative overflow-hidden"
              >
                {/* Top Chip Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Cpu className="w-4 h-4 text-cyan" />
                      <span className="text-xs font-mono text-cyan uppercase tracking-wider font-bold">
                        {activeChip.family}
                      </span>
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-black text-white">
                      {activeChip.code}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right font-mono text-xs">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold inline-block"
                      style={{
                        backgroundColor: `${activeChip.color}20`,
                        color: activeChip.color,
                        border: `1px solid ${activeChip.color}55`,
                      }}
                    >
                      {activeChip.frequency} CLOCK
                    </span>
                    <span className="block text-steel-light text-[11px] mt-1">
                      {activeChip.package}
                    </span>
                  </div>
                </div>

                {/* Live Animated SVG Die & Pinout Matrix */}
                <InteractiveChipDie chip={activeChip} />

                {/* Tagline Creed */}
                <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs font-mono text-cyan font-medium">
                  "{activeChip.tagline}"
                </div>

                {/* Technical Specifications Matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs font-mono">
                  <div className="p-3.5 rounded-xl bg-[#050c18] border border-white/10 space-y-1">
                    <span className="text-white/40 block text-[10px] uppercase">
                      MEMORY ARCHITECTURE:
                    </span>
                    <span className="text-white font-semibold text-sm">{activeChip.flash}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#050c18] border border-white/10 space-y-1">
                    <span className="text-white/40 block text-[10px] uppercase">
                      OPERATING VOLTAGE:
                    </span>
                    <span className="text-cyan font-semibold text-sm">{activeChip.voltage}</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#050c18] border border-white/10 space-y-1 col-span-1 sm:col-span-2">
                    <span className="text-white/40 block text-[10px] uppercase">
                      HARDWARE PERIPHERALS &amp; BUSES:
                    </span>
                    <span className="text-white font-medium text-xs leading-relaxed">
                      {activeChip.peripherals}
                    </span>
                  </div>
                </div>

                {/* Real-World Lab Application */}
                <div className="pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-white/40 font-mono block text-[10px] uppercase">
                      RVSCET LAB DEPLOYMENT:
                    </span>
                    <span className="text-white font-display font-semibold text-sm">
                      {activeChip.application}
                    </span>
                  </div>

                  <Link
                    to="/domains"
                    className="btn-glow-cyan text-xs py-2.5 px-5 self-start sm:self-auto shrink-0"
                  >
                    <span>Master This Chip</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
