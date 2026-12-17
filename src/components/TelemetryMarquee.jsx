import React from "react";
import { Cpu, Radio, Zap, Bot, ShieldCheck, Activity, Sparkles } from "lucide-react";

const TELEMETRY_ITEMS = [
  { icon: Sparkles, label: "5-DAY ADVANCED IoT WORKSHOP", tag: "COMPLETED · 10–16 DEC 2026", accent: "text-emerald-400" },
  { icon: Bot, label: "AUTONOMOUS AGRO-ROVER", tag: "SOLAR ROVER", accent: "text-[#00d4ff]" },
  { icon: Cpu, label: "STM32F4 ARM CORTEX-M4", tag: "84 MHz", accent: "text-white" },
  { icon: Radio, label: "LORA 433MHZ TELEMETRY MESH", tag: "10KM LOS", accent: "text-[#00d4ff]" },
  { icon: ShieldCheck, label: "SMART HELMET CRASH SOS", tag: "VERIFIED", accent: "text-emerald-400" },
  { icon: Zap, label: "CUSTOM KICAD MULTI-LAYER PCBS", tag: "IN-HOUSE", accent: "text-white" },
  { icon: Activity, label: "100MHZ 4-CH DSO BENCH", tag: "LAB 304", accent: "text-[#00d4ff]" },
];

export default function TelemetryMarquee() {
  return (
    <div className="relative border-y border-white/[0.07] bg-[#040a18]/90 backdrop-blur-md overflow-hidden py-3 select-none">
      {/* Edge fade masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#050816] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#050816] to-transparent z-10" />

      <div className="animate-marquee flex items-center gap-6 sm:gap-10">
        {[...TELEMETRY_ITEMS, ...TELEMETRY_ITEMS].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div key={idx} className="flex items-center gap-3 shrink-0 group">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] group-hover:border-[#00d4ff]/40 transition-colors">
                <Icon className={`w-3.5 h-3.5 ${item.accent}`} />
                <span className="font-mono text-[11px] font-semibold tracking-wider text-white/90">
                  {item.label}
                </span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-[#00d4ff]/15 text-[#00d4ff] font-bold">
                  {item.tag}
                </span>
              </div>
              <span className="w-1.5 h-1.5 rounded-full bg-[#00d4ff]/40" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
