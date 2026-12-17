import React, { useState } from "react";
import { Activity, Zap, Power } from "lucide-react";

const CONNECTIONS = [
  {
    id: "trig",
    shortLabel: "GPIO 5",
    component: "HC-SR04 Ultrasonic Sensor",
    pin: "GPIO 5 → TRIG",
    signalType: "Digital Output (10 µs Pulse)",
    destination: "HC-SR04 Pin 2 (Trigger)",
    color: "#2FB36B",
    path: "M 225 148 C 280 85, 390 85, 445 112",
    voltage: "3.3V Logic Pulse",
  },
  {
    id: "echo",
    shortLabel: "GPIO 18",
    component: "HC-SR04 Ultrasonic Sensor",
    pin: "GPIO 18 ← ECHO",
    signalType: "Digital Input (Pulse Width)",
    destination: "HC-SR04 Pin 3 (Echo Return)",
    color: "#29ABE2",
    path: "M 225 166 C 280 112, 390 112, 445 130",
    voltage: "3.3V / Divided Echo",
  },
  {
    id: "led",
    shortLabel: "GPIO 13",
    component: "Status Indicator LEDs",
    pin: "GPIO 13 → ANODE",
    signalType: "PWM / Digital Alert Output",
    destination: "220 Ω Resistor → Alert LED",
    color: "#1048AA",
    path: "M 225 192 C 295 215, 375 235, 455 242",
    voltage: "3.3V @ 10 mA",
  },
  {
    id: "motor",
    shortLabel: "GPIO 14/27",
    component: "L298N Motor Driver",
    pin: "GPIO 14 / 27 → IN1/IN2",
    signalType: "H-Bridge Direction + PWM",
    destination: "L298N Control Header",
    color: "#E11D48",
    path: "M 135 224 C 135 275, 240 295, 320 295",
    voltage: "3.3V Control / 7.4V Drive",
  },
  {
    id: "pwr",
    shortLabel: "5V / GND",
    component: "Power Distribution Rail",
    pin: "5V / GND",
    signalType: "Regulated Power Bus",
    destination: "Sensor VCC & Driver Logic",
    color: "#48524D",
    path: "M 225 128 C 285 60, 395 60, 445 94",
    voltage: "5.0V DC Regulated",
  },
];

export default function WireItSection() {
  const [distanceCm, setDistanceCm] = useState(28);
  const [powerOn, setPowerOn] = useState(true);
  const [selectedConnId, setSelectedConnId] = useState("trig");

  const isObstacle = powerOn && distanceCm < 20;
  const echoDurationUs = Math.round(distanceCm * 58.2);
  const selectedConn = CONNECTIONS.find((c) => c.id === selectedConnId) || CONNECTIONS[0];

  return (
    <section
      id="wire-it"
      className="py-20 sm:py-28 border-b border-wb-line bg-wb-canvas scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 tracking-wider uppercase block">
              06 / Electronics · Wire it.
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.02]"
              style={{ fontSize: "clamp(32px, 4.2vw, 52px)" }}
            >
              Every connection <br />
              has a purpose.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Bolt an ESP32 on top, add an ultrasonic sensor, then trace wires
              pin to pin. Click any wire to inspect its signal type and live
              electrical state.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setPowerOn((p) => !p)}
            className={`wb-btn py-2.5 px-4 text-xs self-start lg:self-auto ${
              powerOn ? "wb-btn-primary" : "wb-btn-secondary"
            }`}
          >
            <Power className="w-3.5 h-3.5" />
            <span>Bench Power: {powerOn ? "ON" : "OFF"}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 wb-panel p-4 sm:p-6 flex flex-col justify-between space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-wb-line">
              <div className="flex items-center gap-2 font-key text-xs">
                <span className={`w-2 h-2 rounded-full ${powerOn ? "bg-wb-axis" : "bg-wb-ink-3"}`} />
                <span className="text-wb-ink font-semibold">
                  SIMULATED DISTANCE-DETECTION CIRCUIT
                </span>
              </div>
              <span className="font-key text-[11px] text-wb-ink-3">
                Click any colored wire or node
              </span>
            </div>

            <div className="relative rounded-2xl wb-grid-bg border border-wb-line p-3 overflow-x-auto">
              <svg
                viewBox="0 0 640 340"
                className="w-full min-w-[500px] h-auto select-none"
                role="img"
                aria-label="Interactive ESP32 ultrasonic distance-detection wiring diagram"
              >
                {CONNECTIONS.map((conn) => {
                  const isSel = selectedConnId === conn.id;
                  return (
                    <g
                      key={conn.id}
                      onClick={() => setSelectedConnId(conn.id)}
                      className="cursor-pointer"
                    >
                      <path d={conn.path} fill="none" stroke="transparent" strokeWidth="16" />
                      <path
                        d={conn.path}
                        fill="none"
                        stroke={conn.color}
                        strokeWidth={isSel ? "4.5" : "2.75"}
                        strokeOpacity={isSel ? 1 : 0.72}
                        strokeLinecap="round"
                      />
                      {powerOn && (
                        <path
                          d={conn.path}
                          fill="none"
                          stroke="#FFFFFF"
                          strokeWidth="2"
                          strokeDasharray="6 14"
                          strokeOpacity={isSel ? 0.95 : 0.55}
                        >
                          <animate
                            attributeName="stroke-dashoffset"
                            from="20"
                            to="0"
                            dur={isSel ? "0.6s" : "1.1s"}
                            repeatCount="indefinite"
                          />
                        </path>
                      )}
                    </g>
                  );
                })}

                {/* ESP32 DevKit */}
                <g transform="translate(45, 95)">
                  <rect
                    width="180"
                    height="130"
                    rx="12"
                    fill="#141A17"
                    stroke={selectedConnId === "trig" || selectedConnId === "echo" ? "#1048AA" : "#48524D"}
                    strokeWidth="2.5"
                  />
                  <rect x="14" y="28" width="52" height="72" rx="4" fill="#D2D8D5" />
                  <text x="40" y="68" textAnchor="middle" fill="#141A17" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                    RF
                  </text>
                  <text x="122" y="45" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontFamily="Unbounded, sans-serif" fontWeight="700">
                    ESP32
                  </text>
                  <text x="122" y="62" textAnchor="middle" fill="#CFE8D6" fontSize="9" fontFamily="JetBrains Mono, monospace">
                    DEVKIT V1
                  </text>
                  <text x="172" y="36" textAnchor="end" fill="#CFE8D6" fontSize="9" fontFamily="JetBrains Mono, monospace">5V</text>
                  <text x="172" y="56" textAnchor="end" fill="#2FB36B" fontSize="9" fontFamily="JetBrains Mono, monospace">GPIO 5</text>
                  <text x="172" y="74" textAnchor="end" fill="#29ABE2" fontSize="9" fontFamily="JetBrains Mono, monospace">GPIO 18</text>
                  <text x="172" y="100" textAnchor="end" fill="#1048AA" fontSize="9" fontFamily="JetBrains Mono, monospace">GPIO 13</text>
                  <circle cx="20" cy="112" r="4" fill={powerOn ? "#2FB36B" : "#48524D"} />
                </g>

                {/* HC-SR04 */}
                <g transform="translate(445, 76)">
                  <rect
                    width="150"
                    height="90"
                    rx="12"
                    fill="#1B4D89"
                    stroke={selectedConnId === "trig" || selectedConnId === "echo" ? "#1048AA" : "#143763"}
                    strokeWidth="2.5"
                  />
                  <circle cx="48" cy="40" r="19" fill="#E1E7E3" stroke="#141A17" strokeWidth="2" />
                  <circle cx="48" cy="40" r="12" fill="#141A17" />
                  <circle cx="102" cy="40" r="19" fill="#E1E7E3" stroke="#141A17" strokeWidth="2" />
                  <circle cx="102" cy="40" r="12" fill="#141A17" />
                  <text x="75" y="78" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="JetBrains Mono, monospace" fontWeight="600">
                    HC-SR04 · {powerOn ? `${distanceCm} cm` : "OFF"}
                  </text>
                </g>

                {/* Status LEDs */}
                <g transform="translate(455, 206)" onClick={() => setSelectedConnId("led")} className="cursor-pointer">
                  <rect
                    width="140"
                    height="68"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={selectedConnId === "led" ? "#1048AA" : "#E1E7E3"}
                    strokeWidth="2.5"
                  />
                  <circle cx="38" cy="34" r="11" fill={!powerOn ? "#E1E7E3" : isObstacle ? "#EF4444" : "#E1E7E3"} />
                  <circle cx="98" cy="34" r="11" fill={!powerOn ? "#E1E7E3" : !isObstacle ? "#2FB36B" : "#E1E7E3"} />
                  <text x="38" y="58" textAnchor="middle" fill="#48524D" fontSize="8" fontFamily="JetBrains Mono, monospace">ALERT</text>
                  <text x="98" y="58" textAnchor="middle" fill="#48524D" fontSize="8" fontFamily="JetBrains Mono, monospace">CLEAR</text>
                </g>

                {/* L298N */}
                <g transform="translate(275, 250)" onClick={() => setSelectedConnId("motor")} className="cursor-pointer">
                  <rect
                    width="145"
                    height="72"
                    rx="12"
                    fill="#B91C1C"
                    stroke={selectedConnId === "motor" ? "#1048AA" : "#7F1D1D"}
                    strokeWidth="2.5"
                  />
                  <text x="72" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
                    L298N DRIVER
                  </text>
                  <text x="72" y="48" textAnchor="middle" fill="#FEE2E2" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
                    {!powerOn ? "STATE: IDLE" : isObstacle ? "MOTORS: HALTED" : "MOTORS: DRIVE PWM"}
                  </text>
                </g>
              </svg>
            </div>

            <div className="p-4 rounded-xl bg-wb-bench border border-wb-line space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-key">
                <span className="text-wb-ink flex items-center gap-2 font-semibold">
                  <Activity className="w-4 h-4 text-wb-orange" />
                  <span>SIMULATED OBJECT DISTANCE</span>
                </span>
                <span className={`font-bold ${!powerOn ? "text-wb-ink-3" : isObstacle ? "text-red-600" : "text-wb-green"}`}>
                  {distanceCm} cm · Echo: {echoDurationUs} µs ·{" "}
                  {!powerOn ? "POWER OFF" : isObstacle ? "THRESHOLD < 20cm (STOP)" : "PATH CLEAR (DRIVE)"}
                </span>
              </div>
              <input
                type="range"
                min="5"
                max="100"
                value={distanceCm}
                onChange={(e) => setDistanceCm(Number(e.target.value))}
                className="w-full accent-[#1048AA]"
                aria-label="Simulated target distance in centimeters"
              />
            </div>
          </div>

          <div className="lg:col-span-4 wb-panel p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="pb-3 border-b border-wb-line flex items-center justify-between">
                <span className="font-key text-xs text-wb-orange font-semibold uppercase tracking-wider">
                  Pin &amp; Signal Inspector
                </span>
                <Zap className="w-4 h-4 text-wb-orange" />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {CONNECTIONS.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setSelectedConnId(c.id)}
                    className={`px-2.5 py-1 rounded-xl text-[11px] font-key border transition-colors ${
                      selectedConnId === c.id
                        ? "bg-wb-orange text-white border-wb-orange font-semibold"
                        : "bg-wb-bench border-wb-line text-wb-ink hover:border-wb-orange"
                    }`}
                  >
                    {c.shortLabel}
                  </button>
                ))}
              </div>

              <div className="p-4 rounded-xl bg-wb-bench border border-wb-line space-y-3">
                <div>
                  <span className="font-key text-[10px] text-wb-ink-3 uppercase block">
                    Component Name
                  </span>
                  <span className="font-brand font-bold text-base text-wb-ink">
                    {selectedConn.component}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 pt-2 border-t border-wb-line font-key text-xs">
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">Pin Number / Channel</span>
                    <span className="text-wb-orange font-semibold">{selectedConn.pin}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">Signal Type</span>
                    <span className="text-wb-ink">{selectedConn.signalType}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">Connection Destination</span>
                    <span className="text-wb-ink">{selectedConn.destination}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-wb-ink-3 uppercase block">Electrical Level</span>
                    <span className="text-wb-ink">{selectedConn.voltage}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-wb-bench border border-wb-line space-y-2 font-key text-[11px]">
              <div className="flex justify-between">
                <span className="text-wb-ink-3">SENSOR STATUS</span>
                <span className={powerOn ? "text-wb-green font-semibold" : "text-wb-ink-3"}>
                  {powerOn ? "LOCKED · 40 kHz" : "OFFLINE"}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-wb-ink-3">MOTOR OUTPUT</span>
                <span className={isObstacle ? "text-red-600 font-semibold" : "text-wb-ink font-semibold"}>
                  {!powerOn ? "0% PWM" : isObstacle ? "0% (BRAKE)" : "75% FWD"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
