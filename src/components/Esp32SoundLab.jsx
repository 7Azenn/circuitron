import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import {
  Volume2,
  Terminal,
  Clock,
  Cpu,
  Lightbulb,
  RotateCcw,
  RotateCw,
  ZoomIn,
  ZoomOut,
  Play,
  Square,
  Copy,
  Check,
  X,
  FileCode2,
  Sliders,
} from "lucide-react";

const SIREN_MODES = [
  {
    id: "wail",
    label: "Wail",
    note: "Slowly up, slowly down.",
    serialBanner: "siren: wail, 600 ↔ 1400 Hz",
  },
  {
    id: "yelp",
    label: "Yelp",
    note: "A quick climb, over and over.",
    serialBanner: "siren: yelp, 600 → 1400 Hz",
  },
  {
    id: "hilo",
    label: "Hi-lo",
    note: "Two notes, taking turns.",
    serialBanner: "siren: hi-lo, 960 / 770 Hz",
  },
];

const PINOUT_ROWS = [
  {
    pin: "GPIO 18",
    target: "Buzzer (+)",
    desc: "Toggled at the pitch tone() asks for.",
    color: "#f0a53a",
  },
  {
    pin: "GPIO 17",
    target: "Resistor → red LED (+)",
    desc: "On for one sweep…",
    color: "#d64a3a",
  },
  {
    pin: "GPIO 16",
    target: "Resistor → blue LED (+)",
    desc: "…off for the next.",
    color: "#3d6fc4",
  },
  {
    pin: "GND",
    target: "− rail → buzzer and LEDs (−)",
    desc: "One return path for all three.",
    color: "#2f3547",
  },
];

const SPECS_ROWS = [
  ["Buzzer", "Passive piezo, 12 mm"],
  ["Sweep", "600 Hz to 1400 Hz"],
  ["Hi-lo", "960 Hz and 770 Hz"],
  ["LED resistors", "220 Ω each"],
  ["Tip", "An active buzzer only beeps at one pitch"],
];

const CALLOUT_DEFS = [
  {
    id: "module",
    part: "buzzer",
    title: "LEDC TIMER",
    body: "Hardware PWM holds each pitch steady.",
    color: "#3d6fc4",
    boxPos: { left: "3%", top: "4%" },
  },
  {
    id: "buzzer",
    part: "buzzer",
    title: "PASSIVE BUZZER",
    body: "Click it to pick the siren and speed.",
    color: "#f0853a",
    boxPos: { left: "31%", top: "4%" },
  },
  {
    id: "leds",
    part: "leds",
    title: "RED & BLUE",
    body: "They swap over on every sweep.",
    color: "#f0b53a",
    boxPos: { right: "4%", top: "4%" },
  },
  {
    id: "gpio18",
    part: "buzzer",
    title: "GPIO 18",
    body: "tone() sets the pitch it toggles at.",
    color: "#8a63c9",
    boxPos: { left: "3%", bottom: "15%" },
  },
  {
    id: "resistors",
    part: "resistors",
    title: "RESISTORS",
    body: "220 Ω for each lamp.",
    color: "#d64a3a",
    boxPos: { right: "4%", bottom: "26%" },
  },
];

function buildBreadboardTexture() {
  const c = document.createElement("canvas");
  c.width = 640;
  c.height = 420;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#f4f1ea";
  ctx.fillRect(0, 0, 640, 420);

  // Subtle top & bottom power rail stripes
  ctx.fillStyle = "#d64a3a";
  ctx.fillRect(28, 22, 584, 4);
  ctx.fillStyle = "#3d6fc4";
  ctx.fillRect(28, 62, 584, 4);

  ctx.fillStyle = "#3d6fc4";
  ctx.fillRect(28, 354, 584, 4);
  ctx.fillStyle = "#d64a3a";
  ctx.fillRect(28, 394, 584, 4);

  // Center DIP channel
  ctx.fillStyle = "#e4dfd4";
  ctx.fillRect(16, 198, 608, 24);

  // Socket holes
  ctx.fillStyle = "#20242a";
  const drawHole = (x, y) => {
    ctx.fillRect(x - 3, y - 3, 6, 6);
  };

  // Power rails (grouped by 5)
  for (let g = 0; g < 5; g++) {
    for (let i = 0; i < 5; i++) {
      const x = 52 + (g * 6 + i) * 18.5;
      drawHole(x, 36);
      drawHole(x, 52);
      drawHole(x, 368);
      drawHole(x, 384);
    }
  }

  // Main matrix: 30 cols x 10 rows (a..e and f..j)
  for (let col = 0; col < 30; col++) {
    const x = 44 + col * 19;
    for (let r = 0; r < 5; r++) {
      drawHole(x, 86 + r * 22);
      drawHole(x, 242 + r * 22);
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function buildEsp32PcbTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#11151b";
  ctx.fillRect(0, 0, 512, 256);

  // Subtle reddish-copper solder-mask sheen down center
  const sheen = ctx.createRadialGradient(210, 128, 12, 210, 128, 170);
  sheen.addColorStop(0, "rgba(135, 42, 42, 0.48)");
  sheen.addColorStop(0.55, "rgba(75, 28, 34, 0.25)");
  sheen.addColorStop(1, "rgba(17, 21, 27, 0)");
  ctx.fillStyle = sheen;
  ctx.fillRect(40, 26, 360, 204);

  // Fine SMD pads & traces
  ctx.strokeStyle = "rgba(212, 175, 55, 0.28)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.moveTo(46 + i * 24, 34);
    ctx.lineTo(68 + i * 24, 112);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(46 + i * 24, 222);
    ctx.lineTo(68 + i * 24, 146);
    ctx.stroke();
  }

  // Gold solder pads along top & bottom rows
  ctx.fillStyle = "#d4af37";
  for (let i = 0; i < 15; i++) {
    ctx.beginPath();
    ctx.arc(46 + i * 26, 20, 5, 0, Math.PI * 2);
    ctx.arc(46 + i * 26, 236, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = "#e2e8f0";
  ctx.font = "bold 13px monospace";
  ctx.fillText("ESP32 DEVKIT", 146, 134);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

function buildRfCanTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#dcdfe3";
  ctx.fillRect(0, 0, 256, 256);
  ctx.strokeStyle = "#b0b7bf";
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, 244, 244);

  // Crisp Wi-Fi waves next to ESP32 badge
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 5;
  [18, 30, 42].forEach((r) => {
    ctx.beginPath();
    ctx.arc(178, 86, r, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  });

  ctx.fillStyle = "#14191f";
  ctx.font = "bold 32px sans-serif";
  ctx.fillText("ESP32", 118, 136);
  ctx.font = "bold 17px monospace";
  ctx.fillStyle = "#334155";
  ctx.fillText("WROOM-32", 118, 162);

  // FCC / Compliance marks on left
  ctx.fillStyle = "#475569";
  ctx.font = "600 10px monospace";
  ctx.fillText("Wi-Fi + BLE", 30, 74);
  ctx.fillText("FCC ID: 2AC7Z", 30, 94);
  ctx.strokeStyle = "#475569";
  ctx.lineWidth = 2;
  ctx.strokeRect(30, 146, 28, 28);

  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

function getSketchLines(siren, step) {
  const base = [
    { text: "const int BUZZER = 18;", kind: "const" },
    { text: "const int RED = 17, BLUE = 16;", kind: "const" },
    { text: "bool red = true;", kind: "const" },
    { text: "", kind: "blank" },
    { text: "void setup() {", kind: "fn" },
    { text: "  pinMode(RED, OUTPUT);", kind: "body" },
    { text: "  pinMode(BLUE, OUTPUT);", kind: "body" },
    { text: "}", kind: "fn" },
    { text: "", kind: "blank" },
    { text: "void flash() {", kind: "fn" },
    { text: "  digitalWrite(RED, red);", kind: "body" },
    { text: "  digitalWrite(BLUE, !red);", kind: "body" },
    { text: "  red = !red;", kind: "body" },
    { text: "}", kind: "fn" },
    { text: "", kind: "blank" },
    { text: "void loop() {", kind: "fn" },
  ];

  let loopBody;
  if (siren === "wail") {
    loopBody = [
      { text: "  flash();", kind: "body" },
      { text: "  for (int hz = 600; hz < 1400; hz += 10) {", kind: "loop" },
      { text: "    tone(BUZZER, hz);", kind: "tone" },
      { text: `    delay(${step});`, kind: "delay" },
      { text: "  }", kind: "loop" },
      { text: "  flash();", kind: "body" },
      { text: "  for (int hz = 1400; hz > 600; hz -= 10) {", kind: "loop" },
      { text: "    tone(BUZZER, hz);", kind: "tone" },
      { text: `    delay(${step});`, kind: "delay" },
      { text: "  }", kind: "loop" },
    ];
  } else if (siren === "yelp") {
    loopBody = [
      { text: "  flash();", kind: "body" },
      { text: "  for (int hz = 600; hz < 1400; hz += 40) {", kind: "loop" },
      { text: "    tone(BUZZER, hz);", kind: "tone" },
      { text: `    delay(${step});`, kind: "delay" },
      { text: "  }", kind: "loop" },
    ];
  } else {
    loopBody = [
      { text: "  flash();", kind: "body" },
      { text: "  tone(BUZZER, 960);", kind: "tone" },
      { text: `  delay(50 * ${step});`, kind: "delay" },
      { text: "  flash();", kind: "body" },
      { text: "  tone(BUZZER, 770);", kind: "tone" },
      { text: `  delay(50 * ${step});`, kind: "delay" },
    ];
  }

  return [...base, ...loopBody, { text: "}", kind: "fn" }];
}

export default function Esp32SoundLab() {
  const canvasHostRef = useRef(null);
  const stageWrapRef = useRef(null);
  const cameraCtrlRef = useRef(null);
  const svgLinesRef = useRef([]);

  const [siren, setSiren] = useState("wail");
  const [stepMs, setStepMs] = useState(14);
  const [volume, setVolume] = useState(40);
  const [infoTab, setInfoTab] = useState("overview");
  const [inspectorOpen, setInspectorOpen] = useState(false);
  const [inspectorPart, setInspectorPart] = useState("buzzer");
  const [showSchematic, setShowSchematic] = useState(true);
  const [simState, setSimState] = useState("stopped"); // 'stopped' | 'uploading' | 'running'
  const [liveFreq, setLiveFreq] = useState(600);
  const [activeColor, setActiveColor] = useState("red");
  const [serialLines, setSerialLines] = useState([
    "Click Run sketch to compile & stream tone(BUZZER, hz) telemetry.",
  ]);
  const [copied, setCopied] = useState(false);

  const simRef = useRef({ siren, stepMs, volume, simState });
  useEffect(() => {
    simRef.current = { siren, stepMs, volume, simState };
  }, [siren, stepMs, volume, simState]);

  const calloutBoxRefs = useRef([]);

  // Real Web Audio Synthesizer for Passive Piezo Buzzer
  const audioRef = useRef({ ctx: null, osc: null, gain: null });

  const stopAudio = () => {
    const { osc, gain } = audioRef.current;
    if (osc && gain && audioRef.current.ctx) {
      try {
        gain.gain.setTargetAtTime(0, audioRef.current.ctx.currentTime, 0.02);
        osc.stop(audioRef.current.ctx.currentTime + 0.06);
      } catch {}
    }
    audioRef.current.osc = null;
    audioRef.current.gain = null;
  };

  const startAudio = (volPercent) => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!audioRef.current.ctx) audioRef.current.ctx = new AudioCtx();
      const ctx = audioRef.current.ctx;
      if (ctx.state === "suspended") ctx.resume();
      stopAudio();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = 600;
      gain.gain.value = (volPercent / 100) * 0.14;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioRef.current.osc = osc;
      audioRef.current.gain = gain;
    } catch {}
  };

  useEffect(() => {
    return () => {
      stopAudio();
      if (audioRef.current.ctx) {
        try {
          audioRef.current.ctx.close();
        } catch {}
      }
    };
  }, []);

  // 3D Stage Scene Builder
  useEffect(() => {
    const container = canvasHostRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const disposables = [];
    const keep = (x) => {
      disposables.push(x);
      return x;
    };
    const std = (color, roughness = 0.48, metalness = 0.14) =>
      keep(new THREE.MeshStandardMaterial({ color, roughness, metalness }));
    const makeMesh = (geo, mat) => {
      keep(geo);
      const m = new THREE.Mesh(geo, mat);
      m.castShadow = true;
      m.receiveShadow = true;
      return m;
    };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    const dom = renderer.domElement;
    dom.style.display = "block";
    dom.style.width = "100%";
    dom.style.height = "100%";
    dom.style.touchAction = "pan-y";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(29, 1, 0.1, 100);
    const lookTarget = new THREE.Vector3(0.28, 0.16, 0.08);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdbe6ee, 1.9));
    const key = new THREE.DirectionalLight(0xffffff, 1.85);
    key.position.set(7, 14, 9);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, far: 35 });
    scene.add(key);

    // Cool blue-grey isometric workbench grid
    const grid = new THREE.GridHelper(32, 40, 0xc5d5dd, 0xdbe6ec);
    grid.position.y = -0.008;
    scene.add(grid);

    const shadowPlane = makeMesh(
      new THREE.PlaneGeometry(24, 24),
      keep(new THREE.ShadowMaterial({ opacity: 0.11 }))
    );
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.castShadow = false;
    scene.add(shadowPlane);

    const labRoot = new THREE.Group();
    scene.add(labRoot);

    const outlineMat = keep(
      new THREE.MeshBasicMaterial({ color: 0x0d1016, side: THREE.BackSide })
    );
    const addOutlined = (geo, mat, thickness = 1.07) => {
      const m = makeMesh(geo, mat);
      const hull = new THREE.Mesh(geo, outlineMat);
      hull.scale.setScalar(thickness);
      m.add(hull);
      return m;
    };

    // 1. High-Detail Stepped ESP32 DevKit (Left side, cleanly angled on bench)
    const espGroup = new THREE.Group();
    espGroup.position.set(-1.75, 0.3, -0.32);

    const pcbSideMat = std(0x0f1318, 0.52, 0.18);
    const pcbTopMat = keep(
      new THREE.MeshStandardMaterial({
        map: keep(buildEsp32PcbTexture()),
        roughness: 0.42,
        metalness: 0.16,
      })
    );
    const espPcb = addOutlined(
      new RoundedBoxGeometry(2.38, 0.095, 1.24, 2, 0.03),
      [pcbSideMat, pcbSideMat, pcbTopMat, pcbSideMat, pcbSideMat, pcbSideMat],
      1.03
    );

    // Narrower stepped RF antenna nose deck + gold PCB antenna fingers
    const antDeck = addOutlined(
      new RoundedBoxGeometry(0.46, 0.08, 0.94, 2, 0.02),
      pcbSideMat,
      1.04
    );
    antDeck.position.set(1.25, -0.005, 0);
    espGroup.add(antDeck);

    const goldTraceMat = std(0xd6ae44, 0.3, 0.78);
    for (let i = 0; i < 7; i++) {
      const strip = makeMesh(new THREE.BoxGeometry(0.32, 0.015, 0.055), goldTraceMat);
      strip.position.set(1.26, 0.042, -0.33 + i * 0.11);
      espGroup.add(strip);
    }

    const rfCanMat = keep(
      new THREE.MeshStandardMaterial({
        map: keep(buildRfCanTexture()),
        roughness: 0.3,
        metalness: 0.48,
      })
    );
    const rfEdgeMat = std(0xcbd5e1, 0.3, 0.72);
    const rfCan = addOutlined(
      new THREE.BoxGeometry(0.88, 0.16, 0.88),
      [rfEdgeMat, rfEdgeMat, rfCanMat, rfEdgeMat, rfEdgeMat, rfEdgeMat],
      1.03
    );
    rfCan.position.set(0.56, 0.125, 0);

    // Protruding beveled silver USB-C connector
    const usbPort = addOutlined(
      new RoundedBoxGeometry(0.34, 0.15, 0.4, 2, 0.04),
      std(0xd8dde2, 0.24, 0.85),
      1.06
    );
    usbPort.position.set(-1.12, 0.11, 0);

    // Detailed EN & BOOT tactile switches
    for (const sz of [-0.34, 0.34]) {
      const btnBase = makeMesh(new RoundedBoxGeometry(0.22, 0.065, 0.18, 2, 0.02), std(0x2a3038, 0.45));
      btnBase.position.set(-0.98, 0.08, sz);
      const btnCap = makeMesh(new THREE.CylinderGeometry(0.044, 0.044, 0.045, 16), std(0x16191d, 0.4));
      btnCap.position.set(-0.98, 0.12, sz);
      espGroup.add(btnBase, btnCap);
    }

    // CP2102 IC + AMS1117 voltage regulator + tantalum cap + green PWR LED
    const cpChip = makeMesh(new THREE.BoxGeometry(0.26, 0.055, 0.26), std(0x0f1216, 0.4));
    cpChip.position.set(-0.58, 0.075, -0.06);
    const reg = makeMesh(new THREE.BoxGeometry(0.18, 0.06, 0.28), std(0x1a1e24, 0.4));
    reg.position.set(-0.56, 0.075, 0.24);
    const capYellow = makeMesh(new THREE.BoxGeometry(0.14, 0.06, 0.1), goldTraceMat);
    capYellow.position.set(-0.22, 0.075, 0.14);

    const pwrLedMat = keep(
      new THREE.MeshStandardMaterial({
        color: 0x22c55e,
        emissive: 0x22c55e,
        emissiveIntensity: 0.3,
      })
    );
    const pwrLed = makeMesh(new THREE.BoxGeometry(0.07, 0.04, 0.07), pwrLedMat);
    pwrLed.position.set(-0.82, 0.07, 0.2);

    // Dual 15-pin upward male header rails + bottom pins
    const pinTopMat = std(0x16191e, 0.45, 0.25);
    const pinBotMat = std(0x4b5563, 0.3, 0.75);
    const plasticMat = std(0x111418, 0.55);
    for (const zOff of [-0.52, 0.52]) {
      const strip = makeMesh(new THREE.BoxGeometry(2.08, 0.09, 0.1), plasticMat);
      strip.position.set(-0.04, 0.09, zOff);
      espGroup.add(strip);
      for (let i = 0; i < 15; i++) {
        const px = -1.0 + i * 0.135;
        const topPin = makeMesh(new THREE.CylinderGeometry(0.036, 0.044, 0.22, 10), pinTopMat);
        topPin.position.set(px, 0.21, zOff);
        const botPin = makeMesh(new THREE.CylinderGeometry(0.018, 0.018, 0.26, 6), pinBotMat);
        botPin.position.set(px, -0.1, zOff);
        espGroup.add(topPin, botPin);
      }
    }
    espGroup.add(espPcb, rfCan, usbPort, cpChip, reg, capYellow, pwrLed);
    labRoot.add(espGroup);

    // 2. Half-Size Breadboard (Right side, detailed holes & rails)
    const bbGroup = new THREE.Group();
    bbGroup.position.set(1.2, 0.13, 0.15);
    const bbMatTop = keep(
      new THREE.MeshStandardMaterial({
        map: keep(buildBreadboardTexture()),
        roughness: 0.62,
        metalness: 0.02,
      })
    );
    const bbSideMat = std(0xebe7de, 0.65, 0.02);
    const bbBody = makeMesh(new THREE.BoxGeometry(3.55, 0.24, 2.3), [
      bbSideMat,
      bbSideMat,
      bbMatTop,
      bbSideMat,
      bbSideMat,
      bbSideMat,
    ]);
    bbGroup.add(bbBody);
    labRoot.add(bbGroup);

    // 3. Upgraded Passive 12mm Piezo Buzzer with Chamfered Square Plinth & + Mark
    const buzzerGroup = new THREE.Group();
    buzzerGroup.position.set(0.65, 0.32, -0.05);
    buzzerGroup.userData.part = "buzzer";

    const buzzerPlinth = addOutlined(
      new RoundedBoxGeometry(0.84, 0.14, 0.84, 2, 0.04),
      std(0x1e2228, 0.48, 0.12),
      1.05
    );
    const buzzerShell = addOutlined(
      new THREE.CylinderGeometry(0.35, 0.35, 0.44, 36),
      std(0x23272e, 0.42, 0.12),
      1.05
    );
    buzzerShell.position.y = 0.24;

    const buzzerRim = makeMesh(
      new THREE.TorusGeometry(0.33, 0.018, 8, 36),
      std(0x323740, 0.45)
    );
    buzzerRim.rotation.x = Math.PI / 2;
    buzzerRim.position.y = 0.46;

    const buzzerHole = makeMesh(
      new THREE.CylinderGeometry(0.08, 0.08, 0.02, 24),
      std(0x0c0e12, 0.3)
    );
    buzzerHole.position.y = 0.462;

    // White '+' polarity embossing on buzzer top-left rim
    const plusMat = std(0xe2e8f0, 0.4);
    const plusH = makeMesh(new THREE.BoxGeometry(0.1, 0.015, 0.026), plusMat);
    plusH.position.set(-0.18, 0.465, -0.14);
    const plusV = makeMesh(new THREE.BoxGeometry(0.026, 0.015, 0.1), plusMat);
    plusV.position.set(-0.18, 0.465, -0.14);

    buzzerGroup.add(buzzerPlinth, buzzerShell, buzzerRim, buzzerHole, plusH, plusV);
    labRoot.add(buzzerGroup);

    // Acoustic Expanding Wave Rings
    const ringMatRed = keep(
      new THREE.MeshBasicMaterial({ color: 0xe0463c, transparent: true, opacity: 0 })
    );
    const ringMatBlue = keep(
      new THREE.MeshBasicMaterial({ color: 0x2f78c4, transparent: true, opacity: 0 })
    );
    const waveRings = [];
    for (let i = 0; i < 3; i++) {
      const rGeo = keep(new THREE.TorusGeometry(0.38, 0.022, 10, 36));
      const ring = new THREE.Mesh(rGeo, ringMatRed);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(0.65, 0.82, -0.05);
      ring.visible = false;
      labRoot.add(ring);
      waveRings.push(ring);
    }

    // 4. Crisp Outlined Glossy Red & Blue 5mm LEDs
    const buildLed = (xPos, zPos, baseHex, partKey) => {
      const g = new THREE.Group();
      g.position.set(xPos, 0.36, zPos);
      g.userData.part = partKey;
      const mat = keep(
        new THREE.MeshStandardMaterial({
          color: baseHex,
          emissive: baseHex,
          emissiveIntensity: 0.24,
          roughness: 0.16,
          metalness: 0.06,
          transparent: true,
          opacity: 0.94,
        })
      );
      const brim = addOutlined(new THREE.CylinderGeometry(0.148, 0.148, 0.048, 24), mat, 1.12);
      brim.position.y = 0.024;
      const cyl = addOutlined(new THREE.CylinderGeometry(0.118, 0.118, 0.25, 24), mat, 1.12);
      cyl.position.y = 0.16;
      const dome = addOutlined(new THREE.SphereGeometry(0.118, 24, 16), mat, 1.12);
      dome.position.y = 0.285;

      // Specular highlight dot
      const glint = makeMesh(
        new THREE.SphereGeometry(0.024, 10, 10),
        keep(new THREE.MeshBasicMaterial({ color: 0xffffff }))
      );
      glint.position.set(-0.045, 0.34, 0.07);

      const legMat = std(0x252b34, 0.3, 0.6);
      for (const lx of [-0.048, 0.048]) {
        const leg = addOutlined(new THREE.CylinderGeometry(0.017, 0.017, 0.2, 8), legMat, 1.25);
        leg.position.set(lx, -0.08, 0);
        g.add(leg);
      }
      g.add(brim, cyl, dome, glint);
      labRoot.add(g);
      return { group: g, mat };
    };

    const redLed = buildLed(1.42, 0.1, 0xf2473f, "leds");
    const blueLed = buildLed(2.05, 0.45, 0x3b7ef6, "leds");

    // 5. 220 Ω Axial Resistors with Red-Red-Brown-Gold bands & bent leads
    const buildResistor = (x, z) => {
      const rg = new THREE.Group();
      rg.position.set(x, 0.32, z);
      rg.userData.part = "resistors";
      const body = makeMesh(new THREE.CylinderGeometry(0.048, 0.048, 0.24, 16), std(0xd7bd92, 0.5));
      body.rotation.z = Math.PI / 2;
      const bandColors = [0xd64a3a, 0xd64a3a, 0x7c4727, 0xd4af37];
      bandColors.forEach((col, i) => {
        const band = makeMesh(new THREE.CylinderGeometry(0.05, 0.05, 0.022, 16), std(col, 0.4));
        band.rotation.z = Math.PI / 2;
        band.position.x = -0.07 + i * 0.045;
        rg.add(band);
      });
      const leadH = makeMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.44, 8), std(0xcbd5e1, 0.25, 0.85));
      leadH.rotation.z = Math.PI / 2;
      for (const sx of [-0.22, 0.22]) {
        const drop = makeMesh(new THREE.CylinderGeometry(0.012, 0.012, 0.12, 8), std(0xcbd5e1, 0.25, 0.85));
        drop.position.set(sx, -0.06, 0);
        rg.add(drop);
      }
      rg.add(body, leadH);
      labRoot.add(rg);
      return rg;
    };
    const rRed = buildResistor(1.18, 0.42);
    const rBlue = buildResistor(1.82, 0.68);

    // 6. DuPont Jumper Wires with Black Connector Sleeves at both ends
    const dupontMat = std(0x16191e, 0.55);
    const addDupontWire = (pts, hexColor) => {
      const start = new THREE.Vector3(...pts[0]);
      const end = new THREE.Vector3(...pts[pts.length - 1]);
      for (const endpoint of [start, end]) {
        const sleeve = makeMesh(new THREE.BoxGeometry(0.08, 0.22, 0.08), dupontMat);
        sleeve.position.set(endpoint.x, endpoint.y + 0.08, endpoint.z);
        const pinTip = makeMesh(new THREE.CylinderGeometry(0.014, 0.014, 0.12, 8), std(0xd1d5db, 0.3, 0.8));
        pinTip.position.set(endpoint.x, endpoint.y - 0.04, endpoint.z);
        labRoot.add(sleeve, pinTip);
      }
      const curvePts = [
        new THREE.Vector3(start.x, start.y + 0.18, start.z),
        ...pts.slice(1, -1).map((p) => new THREE.Vector3(...p)),
        new THREE.Vector3(end.x, end.y + 0.18, end.z),
      ];
      const curve = new THREE.CatmullRomCurve3(curvePts);
      const tube = makeMesh(new THREE.TubeGeometry(curve, 24, 0.032, 10, false), std(hexColor, 0.42));
      labRoot.add(tube);
    };

    // GPIO 18 (Orange) -> Buzzer
    addDupontWire([[-0.98, 0.34, 0.2], [-0.2, 0.92, 0.08], [0.46, 0.26, 0.18]], 0xf0a53a);
    // GPIO 17 (Red) -> Red Resistor -> Red LED
    addDupontWire([[-0.87, 0.34, 0.2], [0.15, 0.98, 0.24], [0.96, 0.26, 0.42]], 0xd64a3a);
    // GPIO 16 (Blue) -> Blue Resistor -> Blue LED
    addDupontWire([[-0.76, 0.34, 0.2], [0.55, 1.05, 0.42], [1.6, 0.26, 0.68]], 0x3d6fc4);
    // GND (Dark Slate) -> Breadboard '-' ground rail
    addDupontWire([[-1.2, 0.34, 0.2], [-0.45, 0.68, 0.68], [0.02, 0.26, 1.02]], 0x262d3d);

    // 3 Black U-shaped Ground Bridge Staples into Bottom '-' Rail
    const bridgeColor = std(0x1b2028, 0.55);
    [0.78, 1.44, 2.08].forEach((bx) => {
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(bx, 0.25, 0.72),
        new THREE.Vector3(bx, 0.42, 0.87),
        new THREE.Vector3(bx, 0.25, 1.02),
      ]);
      labRoot.add(makeMesh(new THREE.TubeGeometry(curve, 12, 0.024, 8, false), bridgeColor));
    });

    // 3D Anchor Points for Projected SVG Callout Leader Lines
    const anchorPositions = {
      module: new THREE.Vector3(-1.19, 0.52, -0.32), // ESP32 RF Shield
      buzzer: new THREE.Vector3(0.65, 0.8, -0.05),   // Piezo Buzzer
      leds: new THREE.Vector3(2.05, 0.65, 0.45),     // Blue & Red LEDs
      gpio18: new THREE.Vector3(-0.98, 0.44, 0.2),   // GPIO 18 jumper pin
      resistors: new THREE.Vector3(1.82, 0.36, 0.68), // 220 Ω Resistors
    };

    // Camera spherical controls (zoomed out cleanly so full ESP32 + breadboard stay unclipped)
    const getInitialRadius = (cw) => (cw && cw < 540 ? 14.6 : 13.2);
    let yaw = 0.52;
    let pitch = 0.62;
    let radius = getInitialRadius(container.clientWidth);
    let targetYaw = yaw;
    let targetPitch = pitch;
    let targetRadius = radius;
    let isDragging = false;
    let downX = 0;
    let downY = 0;
    let lx = 0;
    let ly = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const resize = () => {
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      if (!cw || !ch) return;
      renderer.setSize(cw, ch, false);
      camera.aspect = cw / ch;
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const onDown = (e) => {
      isDragging = true;
      downX = e.clientX;
      downY = e.clientY;
      lx = e.clientX;
      ly = e.clientY;
      dom.style.cursor = "grabbing";
    };
    const onMove = (e) => {
      if (!isDragging) return;
      targetYaw -= (e.clientX - lx) * 0.008;
      targetPitch = Math.max(0.25, Math.min(1.18, targetPitch + (e.clientY - ly) * 0.006));
      lx = e.clientX;
      ly = e.clientY;
    };
    const onUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      dom.style.cursor = "grab";
      if (Math.hypot(e.clientX - downX, e.clientY - downY) < 6) {
        const rect = dom.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(labRoot.children, true);
        if (hits.length) {
          let node = hits[0].object;
          while (node && !node.userData.part) node = node.parent;
          if (node?.userData?.part) {
            setInspectorPart(node.userData.part);
            setInspectorOpen(true);
          }
        }
      }
    };

    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    cameraCtrlRef.current = {
      turnLeft: () => {
        targetYaw += 0.35;
      },
      turnRight: () => {
        targetYaw -= 0.35;
      },
      zoomIn: () => {
        targetRadius = Math.max(5.2, targetRadius - 1.0);
      },
      zoomOut: () => {
        targetRadius = Math.min(16.0, targetRadius + 1.0);
      },
      resetView: () => {
        targetYaw = 0.52;
        targetPitch = 0.62;
        targetRadius = getInitialRadius(container.clientWidth);
      },
      focusPart: (partKey) => {
        setInspectorPart(partKey);
        setInspectorOpen(true);
        targetRadius = 8.4;
        if (partKey === "buzzer") targetYaw = 0.45;
        else targetYaw = 0.72;
      },
    };

    const proj = new THREE.Vector3();
    let raf = 0;
    let simElapsedMs = 0;
    let cycleCount = 0;
    let lastSwitchedColor = "";
    let lastFreqUiUpdate = 0;
    let lastTime = performance.now();

    const animate = (now) => {
      raf = requestAnimationFrame(animate);
      const dtSec = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!isVisible) return;

      const { siren: mode, stepMs: stMs, volume: vol, simState: state } = simRef.current;

      if (state === "running") {
        pwrLedMat.emissiveIntensity = 1.6;
        const p = Math.max(1, stMs);
        simElapsedMs += dtSec * 1000;
        const cycleLen = (mode === "wail" ? 160 : mode === "yelp" ? 20 : 100) * p;
        while (simElapsedMs >= cycleLen) {
          simElapsedMs -= cycleLen;
          cycleCount++;
        }

        const stepIdx = Math.floor(simElapsedMs / p);
        let isRed = true;
        let freq = 600;
        if (mode === "wail") {
          isRed = stepIdx < 80;
          freq = isRed ? 600 + stepIdx * 10 : 1400 - (stepIdx - 80) * 10;
        } else if (mode === "yelp") {
          isRed = cycleCount % 2 === 0;
          freq = 600 + stepIdx * 40;
        } else {
          isRed = simElapsedMs < 50 * p;
          freq = isRed ? 960 : 770;
        }

        redLed.mat.emissiveIntensity = isRed ? 2.4 : 0.12;
        blueLed.mat.emissiveIntensity = !isRed ? 2.4 : 0.12;

        if (audioRef.current.osc && audioRef.current.gain && audioRef.current.ctx) {
          const t = audioRef.current.ctx.currentTime;
          audioRef.current.osc.frequency.setTargetAtTime(freq, t, 0.015);
          audioRef.current.gain.gain.setTargetAtTime((vol / 100) * 0.14, t, 0.02);
        }

        waveRings.forEach((ring, i) => {
          const phase = (now * 0.0014 + i * 0.33) % 1;
          ring.visible = true;
          ring.material = isRed ? ringMatRed : ringMatBlue;
          ring.material.opacity = (1 - phase) * 0.8;
          ring.scale.setScalar(0.8 + phase * 2.2);
          ring.position.y = 0.84 + phase * 0.72;
        });

        const nextColor = isRed ? "red" : "blue";
        if (nextColor !== lastSwitchedColor) {
          lastSwitchedColor = nextColor;
          setActiveColor(nextColor);
          setSerialLines((prev) => [
            ...prev.slice(-8),
            isRed ? "RED on · blue off" : "BLUE on · red off",
          ]);
        }

        if (now - lastFreqUiUpdate > 65) {
          lastFreqUiUpdate = now;
          setLiveFreq(Math.round(freq));
        }
      } else {
        pwrLedMat.emissiveIntensity = state === "uploading" ? 0.9 : 0.25;
        redLed.mat.emissiveIntensity = 0.2;
        blueLed.mat.emissiveIntensity = 0.2;
        waveRings.forEach((r) => {
          r.visible = false;
        });
      }

      yaw += (targetYaw - yaw) * Math.min(1, dtSec * 8);
      pitch += (targetPitch - pitch) * Math.min(1, dtSec * 8);
      radius += (targetRadius - radius) * Math.min(1, dtSec * 8);

      camera.position.set(
        lookTarget.x + radius * Math.cos(pitch) * Math.sin(yaw),
        lookTarget.y + radius * Math.sin(pitch),
        lookTarget.z + radius * Math.cos(pitch) * Math.cos(yaw)
      );
      camera.lookAt(lookTarget);
      camera.updateMatrixWorld();

      renderer.render(scene, camera);

      // Project 3D anchors onto 2D stage for Callout dashed SVG leader lines
      const cw = container.clientWidth;
      const ch = container.clientHeight;
      const stageRect = stageWrapRef.current?.getBoundingClientRect();
      if (cw > 0 && ch > 0 && stageRect) {
        CALLOUT_DEFS.forEach((def, i) => {
          const pathEl = svgLinesRef.current[i];
          const boxEl = calloutBoxRefs.current[i];
          if (!pathEl || !boxEl) return;
          const anchor = anchorPositions[def.id];
          proj.copy(anchor).project(camera);
          const ax = ((proj.x + 1) / 2) * cw;
          const ay = ((-proj.y + 1) / 2) * ch;

          const bRect = boxEl.getBoundingClientRect();
          const bx = bRect.left - stageRect.left + bRect.width * 0.5;
          const by =
            def.boxPos.bottom !== undefined
              ? bRect.top - stageRect.top
              : bRect.bottom - stageRect.top;

          const midY = (ay + by) / 2;
          pathEl.setAttribute(
            "d",
            `M ${bx.toFixed(1)} ${by.toFixed(1)} L ${bx.toFixed(1)} ${midY.toFixed(1)} L ${ax.toFixed(1)} ${ay.toFixed(1)}`
          );
          const dotEl = pathEl.nextSibling;
          if (dotEl) {
            dotEl.setAttribute("cx", ax.toFixed(1));
            dotEl.setAttribute("cy", ay.toFixed(1));
          }
        });
      }
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      disposables.forEach((d) => d.dispose?.());
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  const handleToggleRun = () => {
    if (simState !== "stopped") {
      stopAudio();
      setSimState("stopped");
      setSerialLines((prev) => [...prev.slice(-6), "Simulation stopped."]);
      return;
    }

    const modeObj = SIREN_MODES.find((m) => m.id === siren) || SIREN_MODES[0];
    setSimState("uploading");
    setSerialLines([
      "Compiling sketch…",
      "Connecting to ESP32 on USB…",
      "Writing… 100%. Hard resetting via RTS pin.",
    ]);
    startAudio(volume);

    setTimeout(() => {
      setSimState((curr) => {
        if (curr !== "uploading") return curr;
        setSerialLines((prev) => [...prev.slice(-4), modeObj.serialBanner]);
        return "running";
      });
    }, 550);
  };

  const sketchLines = getSketchLines(siren, stepMs);
  const fullCodeText = sketchLines.map((l) => l.text).join("\n");

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(fullCodeText);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };

  const currentMode = SIREN_MODES.find((m) => m.id === siren) || SIREN_MODES[0];

  const renderCalloutIcon = (id) => {
    if (id === "module") return <Cpu className="w-3.5 h-3.5 text-[#1048AA]" />;
    if (id === "buzzer") return <Volume2 className="w-3.5 h-3.5 text-[#1048AA]" />;
    if (id === "leds") return <Lightbulb className="w-3.5 h-3.5 text-[#1048AA]" />;
    if (id === "gpio18") return <Terminal className="w-3.5 h-3.5 text-[#1048AA]" />;
    return <Sliders className="w-3.5 h-3.5 text-[#1048AA]" />;
  };

  return (
    <div className="rounded-[26px] border border-wb-line bg-white p-4 sm:p-6 shadow-wb-panel space-y-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-wb-line">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#1048AA] text-white flex items-center justify-center shrink-0">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2 font-key text-[11px] uppercase tracking-wider text-[#1048AA] font-semibold">
              <span>ESP32 Sound Lab · Lesson 05</span>
              <span>·</span>
              <span>LEDC Hardware PWM</span>
            </div>
            <h3 className="font-brand font-bold text-xl sm:text-2xl text-[#1048AA] tracking-tight">
              Sound a Siren — Interactive ESP32 Synthesizer
            </h3>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setInspectorPart("buzzer");
              setInspectorOpen((o) => !o);
            }}
            className={`px-3 py-1 rounded-full font-key text-[11px] font-semibold border transition-colors cursor-pointer ${
              inspectorOpen
                ? "bg-[#1048AA] text-white border-[#1048AA]"
                : "bg-[#F0F5F7] border-wb-line text-[#1048AA] hover:border-[#1048AA]"
            }`}
          >
            {inspectorOpen ? "Hide Siren Controls" : "Configure Siren / Buzzer"}
          </button>

          <span
            className={`px-3 py-1 rounded-full font-key text-[11px] font-semibold border ${
              simState === "running"
                ? "bg-[#E9F8EE] border-[#22A653]/40 text-[#187941]"
                : "bg-[#F0F5F7] border-wb-line text-wb-ink-2"
            }`}
          >
            {simState === "running"
              ? `♪ ${liveFreq} Hz · ${activeColor.toUpperCase()} LED`
              : simState === "uploading"
              ? "Uploading to ESP32…"
              : "LEDs Idle · Click Run sketch"}
          </span>
        </div>
      </div>

      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* LEFT: 3D ESP32 Breadboard Stage + 5 Callouts + Closeable Piezo Buzzer Card + Schematic */}
        <div
          ref={stageWrapRef}
          className="lg:col-span-7 relative rounded-[22px] border border-wb-line bg-[#F0F5F7] min-h-[500px] sm:min-h-[560px] overflow-hidden flex flex-col justify-between"
        >
          <div ref={canvasHostRef} className="absolute inset-0 w-full h-full" />

          {/* Dashed SVG Leader Lines + 5 Callouts (Visible when Inspector card is closed) */}
          {!inspectorOpen && (
            <>
              <svg
                aria-hidden="true"
                className="hidden sm:block pointer-events-none absolute inset-0 w-full h-full z-[6]"
              >
                {CALLOUT_DEFS.map((def, i) => (
                  <g key={def.id}>
                    <path
                      ref={(el) => (svgLinesRef.current[i] = el)}
                      fill="none"
                      stroke={def.color}
                      strokeWidth="1.4"
                      strokeDasharray="4 4"
                      opacity="0.8"
                    />
                    <circle r="4" fill={def.color} stroke="#ffffff" strokeWidth="1.5" />
                  </g>
                ))}
              </svg>

              {CALLOUT_DEFS.map((def, i) => (
                <button
                  key={def.id}
                  ref={(el) => (calloutBoxRefs.current[i] = el)}
                  type="button"
                  onClick={() => cameraCtrlRef.current?.focusPart(def.part)}
                  style={def.boxPos}
                  className="hidden sm:flex absolute z-10 max-w-[178px] text-left items-start gap-2 rounded-xl border border-wb-line bg-white/95 px-2.5 py-2 shadow-sm hover:border-[#1048AA] hover:shadow-md transition-all cursor-pointer backdrop-blur-xs"
                >
                  <span className="w-6 h-6 rounded-lg bg-[#F0F5F7] border border-wb-line flex items-center justify-center shrink-0 mt-0.5">
                    {renderCalloutIcon(def.id)}
                  </span>
                  <div className="min-w-0">
                    <div className="font-brand font-bold text-[10px] tracking-wide text-[#1048AA]">
                      {def.title}
                    </div>
                    <div className="text-[10.5px] leading-snug text-wb-ink-2 mt-0.5">
                      {def.body}
                    </div>
                  </div>
                </button>
              ))}
            </>
          )}

          {/* Piezo Buzzer / Part Inspector Dialog (Opens when Passive Buzzer / 3D part clicked) */}
          {inspectorOpen ? (
            <div className="relative z-20 m-3.5 sm:m-4 max-w-[270px] rounded-2xl border border-[#C3D2D9] bg-white/95 p-3.5 shadow-lg backdrop-blur-sm space-y-3">
              <div className="flex items-center justify-between border-b border-[#C3D2D9] pb-2">
                <span className="font-brand font-bold text-xs uppercase tracking-wide text-[#1048AA] flex items-center gap-1.5">
                  <Sliders className="w-3.5 h-3.5 text-wb-orange" />
                  <span>
                    {inspectorPart === "leds"
                      ? "5 mm Red & Blue LEDs"
                      : inspectorPart === "resistors"
                      ? "220 Ω Resistors"
                      : "Piezo Buzzer"}
                  </span>
                </span>
                <button
                  type="button"
                  onClick={() => setInspectorOpen(false)}
                  className="p-1 rounded-md text-wb-ink-3 hover:bg-[#F0F5F7] hover:text-wb-ink cursor-pointer"
                  aria-label="Close part inspector"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {inspectorPart === "buzzer" ? (
                <>
                  <p className="text-[11.5px] text-wb-ink-2 leading-snug">
                    A disc that flexes when GPIO 18 toggles — that is the sound you hear.
                  </p>

                  <div>
                    <span className="font-key text-[10px] font-semibold uppercase tracking-wider text-wb-ink-3 block mb-1.5">
                      Siren
                    </span>
                    <div className="inline-flex rounded-xl bg-[#EBF1F4] p-1 gap-1">
                      {SIREN_MODES.map((m) => (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => setSiren(m.id)}
                          className={`px-2.5 py-1 rounded-lg text-xs font-ui font-semibold transition-colors cursor-pointer ${
                            siren === m.id
                              ? "bg-[#1048AA] text-white"
                              : "text-wb-ink-2 hover:text-wb-ink"
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                    <p className="mt-1 text-[11px] text-wb-ink-3">{currentMode.note}</p>
                  </div>

                  <div>
                    <div className="flex justify-between font-key text-[10.5px] text-wb-ink mb-1">
                      <span>Each step lasts</span>
                      <span className="font-bold">{stepMs} ms</span>
                    </div>
                    <input
                      type="range"
                      min={4}
                      max={30}
                      step={1}
                      value={stepMs}
                      onChange={(e) => setStepMs(Number(e.target.value))}
                      className="w-full accent-wb-orange cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between font-key text-[10.5px] text-wb-ink mb-1">
                      <span>Speaker volume</span>
                      <span className="font-bold">{volume}%</span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={volume}
                      onChange={(e) => setVolume(Number(e.target.value))}
                      className="w-full accent-wb-orange cursor-pointer"
                    />
                  </div>
                </>
              ) : inspectorPart === "leds" ? (
                <div className="space-y-2">
                  <p className="text-[11.5px] text-wb-ink-2 leading-relaxed">
                    Red (GPIO 17) and Blue (GPIO 16) swap over on every sweep inside{" "}
                    <code className="text-wb-orange">flash()</code>.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInspectorPart("buzzer")}
                    className="text-[11px] font-key font-semibold text-wb-orange hover:underline cursor-pointer"
                  >
                    Switch to Piezo Buzzer controls →
                  </button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="text-[11.5px] text-wb-ink-2 leading-relaxed">
                    Two 220 Ω axial resistors (Red-Red-Brown-Gold) protect the Red and Blue 5 mm LEDs.
                  </p>
                  <button
                    type="button"
                    onClick={() => setInspectorPart("buzzer")}
                    className="text-[11px] font-key font-semibold text-wb-orange hover:underline cursor-pointer"
                  >
                    Switch to Piezo Buzzer controls →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="h-2" />
          )}

          {/* Live Pitch Callout Pill when running */}
          {simState === "running" && (
            <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-20 rounded-full bg-[#1048AA] px-3 py-1 font-key text-xs font-semibold text-white shadow-md">
              ♪ {liveFreq} Hz
            </div>
          )}

          {/* Subtle Workbench Watermark + Bottom Controls + Schematic */}
          <div className="relative z-10 m-3.5 sm:m-4 flex flex-wrap items-end justify-between gap-3 pointer-events-none">
            <div className="pointer-events-auto flex flex-wrap items-center gap-1.5 rounded-2xl border border-[#C3D2D9] bg-white/95 p-1.5 shadow-sm">
              <button
                type="button"
                onClick={() => cameraCtrlRef.current?.turnLeft()}
                title="Turn left"
                className="p-1.5 rounded-lg hover:bg-[#EBF1F4] text-[#1048AA] cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => cameraCtrlRef.current?.turnRight()}
                title="Turn right"
                className="p-1.5 rounded-lg hover:bg-[#EBF1F4] text-[#1048AA] cursor-pointer"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => cameraCtrlRef.current?.zoomOut()}
                title="Zoom out"
                className="p-1.5 rounded-lg hover:bg-[#EBF1F4] text-[#1048AA] cursor-pointer"
              >
                <ZoomOut className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => cameraCtrlRef.current?.zoomIn()}
                title="Zoom in"
                className="p-1.5 rounded-lg hover:bg-[#EBF1F4] text-[#1048AA] cursor-pointer"
              >
                <ZoomIn className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setShowSchematic((s) => !s)}
                className={`px-2 py-1 rounded-lg text-[11px] font-key font-semibold cursor-pointer ${
                  showSchematic ? "bg-wb-orange text-white" : "bg-[#EBF1F4] text-[#1048AA]"
                }`}
              >
                Schematic
              </button>
              <button
                type="button"
                onClick={() => {
                  setInspectorOpen(false);
                  cameraCtrlRef.current?.resetView();
                }}
                className="px-2 py-1 rounded-lg bg-[#EBF1F4] text-[11px] font-key font-semibold text-[#1048AA] hover:border-wb-orange cursor-pointer"
              >
                Reset
              </button>
            </div>

            {showSchematic && (
              <div className="pointer-events-auto rounded-xl border border-[#C3D2D9] bg-white/95 p-2 shadow-md w-[205px]">
                <div className="flex items-center justify-between font-key text-[9.5px] font-bold text-[#1048AA] pb-1 border-b border-[#C3D2D9]">
                  <span>SCHEMATIC</span>
                  <button
                    type="button"
                    onClick={() => setShowSchematic(false)}
                    className="text-wb-ink-3 hover:text-wb-ink cursor-pointer"
                    aria-label="Close schematic"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
                <svg viewBox="0 0 260 112" className="w-full h-auto mt-1">
                  <rect x="6" y="10" width="58" height="92" rx="6" fill="#EBF1F4" stroke="#24324A" strokeWidth="1.5" />
                  <text x="35" y="24" textAnchor="middle" fontSize="8" fontWeight="700" fill="#1048AA" fontFamily="JetBrains Mono">ESP32</text>
                  <text x="35" y="42" textAnchor="middle" fontSize="7" fill="#d97706" fontFamily="JetBrains Mono">GPIO 18</text>
                  <text x="35" y="62" textAnchor="middle" fontSize="7" fill="#d64a3a" fontFamily="JetBrains Mono">GPIO 17</text>
                  <text x="35" y="82" textAnchor="middle" fontSize="7" fill="#3d6fc4" fontFamily="JetBrains Mono">GPIO 16</text>
                  <text x="35" y="96" textAnchor="middle" fontSize="7" fill="#4b5563" fontFamily="JetBrains Mono">GND</text>
                  <line x1="64" y1="39" x2="145" y2="39" stroke="#f0a53a" strokeWidth="2" />
                  <circle cx="160" cy="39" r="10" fill="#16191d" />
                  <text x="160" y="24" textAnchor="middle" fontSize="7" fill="#1048AA" fontFamily="JetBrains Mono">Buzzer</text>
                  <line x1="64" y1="59" x2="115" y2="59" stroke="#d64a3a" strokeWidth="2" />
                  <rect x="115" y="54" width="24" height="10" rx="2" fill="#d6be96" />
                  <line x1="139" y1="59" x2="170" y2="59" stroke="#d64a3a" strokeWidth="2" />
                  <circle cx="180" cy="59" r="7" fill="#d64a3a" />
                  <line x1="64" y1="79" x2="115" y2="79" stroke="#3d6fc4" strokeWidth="2" />
                  <rect x="115" y="74" width="24" height="10" rx="2" fill="#d6be96" />
                  <line x1="139" y1="79" x2="170" y2="79" stroke="#3d6fc4" strokeWidth="2" />
                  <circle cx="180" cy="79" r="7" fill="#3d6fc4" />
                  <line x1="170" y1="39" x2="222" y2="39" stroke="#2f3547" strokeWidth="1.8" />
                  <line x1="187" y1="59" x2="222" y2="59" stroke="#2f3547" strokeWidth="1.8" />
                  <line x1="187" y1="79" x2="222" y2="79" stroke="#2f3547" strokeWidth="1.8" />
                  <line x1="222" y1="39" x2="222" y2="95" stroke="#2f3547" strokeWidth="1.8" />
                  <line x1="64" y1="95" x2="222" y2="95" stroke="#2f3547" strokeWidth="1.8" />
                </svg>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT: Stacked Lesson Card + Try It Yourself Code & Serial Monitor */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="rounded-[22px] border border-wb-line bg-[#F8FAFC] p-4 sm:p-5 shadow-wb-sm space-y-3">
            <div className="flex items-center gap-4 border-b border-wb-line pb-2 text-xs font-ui font-bold">
              {[
                { id: "overview", label: "OVERVIEW" },
                { id: "pinout", label: "PINOUT" },
                { id: "example", label: "EXAMPLE" },
                { id: "specs", label: "SPECIFICATIONS" },
              ].map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setInfoTab(t.id)}
                  className={`pb-1.5 -mb-[9px] border-b-2 transition-colors cursor-pointer ${
                    infoTab === t.id
                      ? "border-[#1048AA] text-[#1048AA]"
                      : "border-transparent text-wb-ink-3 hover:text-[#12161C]"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>

            {infoTab === "overview" && (
              <div className="space-y-3">
                <h4 className="font-brand font-bold text-lg text-[#1048AA]">
                  SOUND A SIREN
                </h4>
                <p className="text-[13px] leading-relaxed text-[#12161C]">
                  A passive buzzer clicks every time its pin flips; flip it hundreds of
                  times a second and you hear a note. Sweep that note up and down in a
                  loop and you have a siren — with a red and a blue lamp swapping over
                  on every sweep.
                </p>
                <div className="space-y-2 pt-1 text-[12.5px] text-[#12161C]">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white border border-wb-line flex items-center justify-center shrink-0">
                      <Volume2 className="w-3.5 h-3.5 text-[#1048AA]" />
                    </span>
                    <span>
                      Sweep a pitch with{" "}
                      <code className="px-1.5 py-0.5 rounded bg-[#E8EFFA] text-[#1048AA] font-key text-[11px]">
                        tone(pin, Hz)
                      </code>
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white border border-wb-line flex items-center justify-center shrink-0">
                      <Terminal className="w-3.5 h-3.5 text-[#1048AA]" />
                    </span>
                    <span>
                      Count with a{" "}
                      <code className="px-1.5 py-0.5 rounded bg-[#E8EFFA] text-[#1048AA] font-key text-[11px]">
                        for
                      </code>{" "}
                      loop
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-white border border-wb-line flex items-center justify-center shrink-0">
                      <Clock className="w-3.5 h-3.5 text-[#1048AA]" />
                    </span>
                    <span>Click the buzzer in 3D to pick the siren and its speed</span>
                  </div>
                </div>
              </div>
            )}

            {infoTab === "pinout" && (
              <div className="space-y-2">
                {PINOUT_ROWS.map((row) => (
                  <div
                    key={row.pin}
                    className="flex items-start justify-between gap-3 rounded-xl border border-wb-line bg-white px-3 py-2 text-xs"
                  >
                    <div className="flex items-center gap-2 font-key font-bold text-[#12161C]">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: row.color }}
                      />
                      <span>{row.pin}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-[#12161C]">{row.target}</div>
                      <div className="text-[11px] text-wb-ink-3">{row.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {infoTab === "example" && (
              <ul className="space-y-2 text-[12.5px] leading-relaxed text-[#12161C]">
                <li>
                  • <strong className="text-[#1048AA]">flash()</strong> lights one lamp, darkens the other, then flips{" "}
                  <code className="font-key text-[#1048AA]">red</code> so the next call swaps them.
                </li>
                <li>
                  • The <strong className="text-[#1048AA]">for loop</strong> steps the pitch with{" "}
                  <code className="font-key text-[#1048AA]">tone(BUZZER, hz)</code> while{" "}
                  <code className="font-key text-[#1048AA]">delay({stepMs})</code> controls sweep speed.
                </li>
                <li>
                  • On the ESP32, <code className="font-key text-[#1048AA]">tone()</code> runs via{" "}
                  <strong className="text-[#1048AA]">LEDC PWM hardware</strong>, holding each note steady.
                </li>
              </ul>
            )}

            {infoTab === "specs" && (
              <div className="divide-y divide-wb-line text-xs">
                {SPECS_ROWS.map(([k, v]) => (
                  <div key={k} className="py-1.5 flex justify-between gap-2">
                    <span className="font-key text-wb-ink-3">{k}</span>
                    <span className="font-semibold text-[#12161C] text-right">{v}</span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="rounded-[22px] border border-wb-line bg-[#F8FAFC] p-4 shadow-wb-sm flex-1 flex flex-col justify-between space-y-3">
            <div className="flex items-center justify-between gap-2">
              <span className="font-brand font-bold text-xs tracking-wider uppercase text-[#1048AA] flex items-center gap-1.5">
                <FileCode2 className="w-3.5 h-3.5 text-[#1048AA]" />
                <span>TRY IT YOURSELF</span>
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleCopyCode}
                  className="p-2 rounded-xl border border-wb-line bg-white text-[#12161C] hover:border-[#1048AA] cursor-pointer"
                  title="Copy Arduino C++ code"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-[#22A653]" /> : <Copy className="w-3.5 h-3.5" />}
                </button>
                <button
                  type="button"
                  onClick={handleToggleRun}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-ui font-bold text-white transition-colors cursor-pointer ${
                    simState !== "stopped"
                      ? "bg-[#E0463C] hover:bg-[#c83a31]"
                      : "bg-[#1048AA] hover:bg-[#0C398A]"
                  }`}
                >
                  {simState !== "stopped" ? (
                    <>
                      <Square className="w-3.5 h-3.5 fill-white" />
                      <span>Stop</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Run sketch</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="max-h-[190px] overflow-y-auto rounded-xl border border-wb-line bg-white p-2.5 font-key text-[11px] leading-[1.5]">
              {sketchLines.map((line, i) => {
                const highlight =
                  simState === "running" && (line.kind === "tone" || line.kind === "delay");
                return (
                  <div
                    key={i}
                    className={`flex rounded px-1 ${
                      highlight ? "bg-[#E8EFFA] text-[#1048AA] font-semibold" : "text-[#12161C]"
                    }`}
                  >
                    <span className="w-6 shrink-0 select-none text-right pr-2.5 text-wb-ink-3">
                      {i + 1}
                    </span>
                    <span className="whitespace-pre">{line.text || " "}</span>
                  </div>
                );
              })}
            </div>

            <div className="rounded-xl border border-wb-line bg-white p-2.5 space-y-1">
              <div className="flex items-center justify-between font-key text-[10px] font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1.5 text-[#12161C]">
                  <span
                    className={`w-2 h-2 rounded-full ${
                      simState === "running"
                        ? "bg-[#22A653]"
                        : simState === "uploading"
                        ? "bg-[#1048AA]"
                        : "bg-wb-ink-3"
                    }`}
                  />
                  <span>SERIAL MONITOR</span>
                </span>
                <span
                  className={
                    simState === "running"
                      ? "text-[#22A653]"
                      : simState === "uploading"
                      ? "text-[#1048AA]"
                      : "text-wb-ink-3"
                  }
                >
                  {simState.toUpperCase()}
                </span>
              </div>
              <div className="max-h-[64px] overflow-y-auto font-key text-[11px] text-[#12161C] leading-snug">
                {serialLines.map((line, idx) => (
                  <div key={idx}>{line}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
