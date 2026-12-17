import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Play, RotateCcw, Code2, Blocks, Terminal } from "lucide-react";

export default function CodeItSection() {
  const [tab, setTab] = useState("blocks");
  const [thresholdCm, setThresholdCm] = useState(20);
  const [simRunning, setSimRunning] = useState(true);
  const [robotPosPct, setRobotPosPct] = useState(12);
  const [copied, setCopied] = useState(false);
  const [showExplanation, setShowExplanation] = useState(true);

  const obstaclePosPct = 76;
  const currentDistCm = Math.max(4, Math.round((obstaclePosPct - robotPosPct) * 0.9));
  const isStopped = currentDistCm < thresholdCm;

  useEffect(() => {
    if (!simRunning) return;
    const timer = setInterval(() => {
      setRobotPosPct((prev) => {
        const dist = Math.round((obstaclePosPct - prev) * 0.9);
        if (dist < thresholdCm) return prev;
        return prev >= 68 ? 10 : prev + 1.1;
      });
    }, 60);
    return () => clearInterval(timer);
  }, [simRunning, thresholdCm]);

  const cppCode = `#include <Arduino.h>

const int TRIG_PIN = 5;
const int ECHO_PIN = 18;
const int MOTOR_L  = 14;
const int MOTOR_R  = 27;

long readDistanceCm() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  long duration = pulseIn(ECHO_PIN, HIGH, 25000);
  return duration * 0.034 / 2;
}

void setup() {
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(MOTOR_L, OUTPUT);
  pinMode(MOTOR_R, OUTPUT);
}

void loop() {
  long distance = readDistanceCm();
  if (distance < ${thresholdCm}) {
    stopMotors();
  } else {
    moveForward();
  }
  delay(60);
}`;

  const handleCopy = () => {
    navigator.clipboard?.writeText(cppCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const resetDemo = () => {
    setRobotPosPct(12);
    setSimRunning(true);
  };

  return (
    <section
      id="code-it"
      className="py-20 sm:py-28 border-b border-wb-line bg-wb-bench scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 tracking-wider uppercase block">
              07 / Code · Code it.
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.02]"
              style={{ fontSize: "clamp(32px, 4.2vw, 52px)" }}
            >
              From hardware <br />
              to intelligence.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Write the sketch in visual blocks or Arduino C++ and run it. The
              board wakes up, the sensor pings, and the simulated rover responds
              in real time.
            </p>
          </div>

          <span className="px-3.5 py-1.5 rounded-full bg-white border border-wb-line font-key text-[11px] text-wb-ink-3 self-start lg:self-auto">
            SIMULATION DEMONSTRATION · NO HARDWARE CONNECTED
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Constructa-style Code Card */}
          <div className="lg:col-span-7 wb-panel overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-white border-b border-wb-line flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex p-1 rounded-full bg-wb-bench border border-wb-line">
                <button
                  type="button"
                  onClick={() => setTab("blocks")}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-ui font-semibold transition-colors flex items-center gap-1.5 ${
                    tab === "blocks" ? "text-white" : "text-wb-ink-2 hover:text-wb-ink"
                  }`}
                >
                  {tab === "blocks" && (
                    <motion.span
                      layoutId="codeItTab"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-wb-orange"
                    />
                  )}
                  <Blocks className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">Block Coding</span>
                </button>

                <button
                  type="button"
                  onClick={() => setTab("cpp")}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-ui font-semibold transition-colors flex items-center gap-1.5 ${
                    tab === "cpp" ? "text-white" : "text-wb-ink-2 hover:text-wb-ink"
                  }`}
                >
                  {tab === "cpp" && (
                    <motion.span
                      layoutId="codeItTab"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-wb-orange"
                    />
                  )}
                  <Code2 className="relative z-10 w-3.5 h-3.5" />
                  <span className="relative z-10">C++ Coding</span>
                </button>
              </div>

              <div className="flex items-center gap-2">
                <label className="font-key text-[11px] text-wb-ink-2 flex items-center gap-1.5">
                  <span>Stop &lt;</span>
                  <select
                    value={thresholdCm}
                    onChange={(e) => setThresholdCm(Number(e.target.value))}
                    className="bg-wb-bench border border-wb-line rounded-lg px-2 py-1 text-wb-ink font-semibold focus:outline-none focus:border-wb-orange"
                  >
                    <option value={15}>15 cm</option>
                    <option value={20}>20 cm</option>
                    <option value={30}>30 cm</option>
                  </select>
                </label>

                {tab === "cpp" && (
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="px-2.5 py-1 rounded-lg bg-wb-bench border border-wb-line hover:border-wb-orange text-[11px] font-key text-wb-ink flex items-center gap-1"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-wb-green" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </div>

            <div className="p-5 flex-1 bg-white">
              <AnimatePresence mode="wait">
                {tab === "blocks" ? (
                  <motion.div
                    key="blocks"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-xl bg-[#F6F9FB] border border-wb-line p-5 space-y-3 font-ui text-xs font-semibold"
                  >
                    <div className="inline-flex items-center px-4 py-2 rounded-lg bg-[#F5A623] text-white shadow-wb-sm">
                      when robot starts
                    </div>
                    <div className="pl-4 border-l-2 border-wb-line space-y-2.5">
                      <div className="inline-flex items-center px-4 py-2 rounded-lg bg-[#14B8A6] text-white shadow-wb-sm">
                        repeat forever
                      </div>
                      <div className="pl-4 border-l-2 border-wb-line space-y-2.5">
                        <div className="px-4 py-2 rounded-lg bg-wb-bench border border-wb-line text-wb-ink inline-block font-key">
                          read ultrasonic distance (cm)
                        </div>
                        <div className="px-4 py-2.5 rounded-lg bg-[#3B82F6] text-white shadow-wb-sm max-w-md">
                          if distance &lt;{" "}
                          <span className="px-1.5 py-0.5 rounded bg-white text-wb-ink font-key font-bold mx-1">
                            {thresholdCm} cm
                          </span>{" "}
                          → stopMotors()
                        </div>
                        <div className="px-4 py-2.5 rounded-lg bg-[#A855F7] text-white shadow-wb-sm max-w-md">
                          else → moveForward()
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="cpp"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                    className="rounded-xl bg-wb-code p-3.5 overflow-x-auto max-h-[340px]"
                  >
                    <table className="w-full font-key text-[11.5px] leading-[1.45] border-collapse">
                      <tbody>
                        {cppCode.split("\n").map((line, i) => (
                          <tr key={i}>
                            <td className="select-none pr-4 text-right text-[#4B5874] w-8 align-top">
                              {i + 1}
                            </td>
                            <td className="text-[#E2E8F0] whitespace-pre">
                              {line.startsWith("#") ? (
                                <span className="text-[#7EE2A0]">{line}</span>
                              ) : line.includes("void ") || line.includes("long ") || line.includes("const int") ? (
                                <span className="text-[#93C5FD]">{line}</span>
                              ) : line.includes("if ") || line.includes("else") ? (
                                <span className="text-[#FDE68A]">{line}</span>
                              ) : (
                                line
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="px-5 py-3 bg-wb-bench border-t border-wb-line">
              <button
                type="button"
                onClick={() => setShowExplanation((s) => !s)}
                className="font-key text-[11px] text-wb-orange font-semibold hover:underline"
              >
                {showExplanation ? "Hide" : "Show"} Firmware Explanation
              </button>
              {showExplanation && (
                <p className="text-xs text-wb-ink-2 mt-1.5 leading-relaxed">
                  The ESP32 pulses <code className="text-wb-ink font-semibold">TRIG_PIN</code> for 10 µs and measures the echo return width via <code className="text-wb-ink font-semibold">pulseIn()</code>. Distance is computed from the speed of sound (0.034 cm/µs ÷ 2). When an obstacle enters &lt; {thresholdCm} cm, both motor channels halt immediately.
                </p>
              )}
            </div>
          </div>

          {/* Right: Live Firmware Execution Demo */}
          <div className="lg:col-span-5 wb-panel p-5 flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-between border-b border-wb-line pb-3">
              <div className="flex items-center gap-2 font-key text-xs text-wb-ink font-semibold">
                <span className={`w-2 h-2 rounded-full ${simRunning ? "bg-wb-green" : "bg-wb-ink-3"}`} />
                <span>FIRMWARE SIMULATION</span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setSimRunning((r) => !r)}
                  className="px-3.5 py-1.5 rounded-xl bg-wb-green hover:bg-[#1f8f48] text-white font-ui text-xs font-semibold flex items-center gap-1.5 transition-colors"
                >
                  <Play className="w-3 h-3" />
                  <span>{simRunning ? "Running" : "Run Sketch"}</span>
                </button>
                <button
                  type="button"
                  onClick={resetDemo}
                  className="p-1.5 rounded-xl bg-wb-bench border border-wb-line hover:border-wb-orange text-wb-ink"
                  aria-label="Reset simulation"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="relative h-52 rounded-xl wb-grid-bg border border-wb-line overflow-hidden flex items-center px-4">
              <div className="absolute left-4 right-4 top-1/2 -translate-y-1/2 h-px border-t border-dashed border-wb-ink-3/40" />

              <div style={{ left: `${robotPosPct}%` }} className="relative z-10 -translate-x-1/2 transition-all duration-75">
                <div className="w-20 h-12 rounded-xl bg-[#C92A2A] border-2 border-wb-ink flex items-center justify-between px-2 shadow-wb-sm">
                  <span className="font-key text-[9px] text-white font-bold">ROVER</span>
                  <span className={`w-2.5 h-2.5 rounded-full ${isStopped ? "bg-amber-300" : "bg-[#7EE2A0]"}`} />
                </div>
                {!isStopped && simRunning && (
                  <div className="absolute left-full top-1/2 -translate-y-1/2 ml-1 w-6 h-8 border-r-2 border-wb-blue rounded-r-full animate-pulse" />
                )}
              </div>

              <div
                style={{ left: `${obstaclePosPct}%` }}
                className="absolute top-1/2 -translate-y-1/2 w-8 h-24 rounded-lg bg-wb-ink flex items-center justify-center shadow-wb-sm"
              >
                <span className="-rotate-90 font-key text-[9px] text-white tracking-wider">WALL</span>
              </div>
            </div>

            <div className="rounded-xl bg-wb-code p-3.5 font-key text-xs space-y-1.5">
              <div className="flex items-center justify-between text-[10px] text-[#8B9BB4] border-b border-white/10 pb-1.5">
                <span className="flex items-center gap-1.5">
                  <Terminal className="w-3 h-3 text-[#7EE2A0]" />
                  <span>SERIAL MONITOR (115200 BAUD)</span>
                </span>
                <span>{simRunning ? "ACTIVE" : "PAUSED"}</span>
              </div>
              <div className="text-[#E2E8F0]">
                &gt; DIST: <span className="text-[#7EE2A0] font-bold">{currentDistCm} cm</span> | THRESHOLD: {thresholdCm} cm
              </div>
              <div className={isStopped ? "text-[#FDE68A]" : "text-[#7EE2A0]"}>
                &gt; STATE:{" "}
                {isStopped
                  ? `STOP_MOTORS() [Obstacle < ${thresholdCm} cm]`
                  : "MOVE_FORWARD() [Path Clear]"}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
