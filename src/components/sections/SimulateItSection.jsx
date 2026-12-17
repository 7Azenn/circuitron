import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import * as THREE from "three";
import { motion, useReducedMotion } from "framer-motion";
import {
  Play,
  Pause,
  RotateCcw,
  ArrowUpRight,
  Sun,
  Flame,
  ShieldAlert,
  Cpu,
  Layers,
  Code2,
} from "lucide-react";
import { SIM_PROJECTS } from "../../three/circuitronSimProjects";

const SPEEDS = [0.5, 1, 2];

export default function SimulateItSection() {
  const [projectId, setProjectId] = useState(SIM_PROJECTS[0].id);
  const [scenarioId, setScenarioId] = useState(SIM_PROJECTS[0].scenarios[0].id);
  const [running, setRunning] = useState(true);
  const [speedScale, setSpeedScale] = useState(1);
  const [solarMode, setSolarMode] = useState("hybrid");
  const [specTab, setSpecTab] = useState("architecture");
  const [telemetry, setTelemetry] = useState({
    primaryMetric: { label: "AZIMUTH (E–W)", value: "90°", ratio: 0.5 },
    secondaryMetric: { label: "ELEVATION (TILT)", value: "42°", ratio: 0.47 },
    thirdMetric: { label: "SOLAR OUTPUT", value: "18.4 W", ratio: 0.84 },
    fourthMetric: { label: "IRRADIANCE", value: "980 W/m²", ratio: 0.89 },
  });
  const [webglError, setWebglError] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const canvasRef = useRef(null);
  const simApiRef = useRef(null);
  const runningRef = useRef(running);
  runningRef.current = running;
  const speedRef = useRef(speedScale);
  speedRef.current = speedScale;
  const solarModeRef = useRef(solarMode);
  solarModeRef.current = solarMode;
  const scenarioIdRef = useRef(scenarioId);
  scenarioIdRef.current = scenarioId;

  const activeProject =
    SIM_PROJECTS.find((p) => p.id === projectId) || SIM_PROJECTS[0];
  const activeScenario =
    activeProject.scenarios.find((s) => s.id === scenarioId) ||
    activeProject.scenarios[0];
  const activeScenarioRef = useRef(activeScenario);
  activeScenarioRef.current = activeScenario;

  const fireTriggerFlagRef = useRef(false);
  const fireResetFlagRef = useRef(false);

  const simStateRef = useRef({
    get solarMode() {
      return solarModeRef.current;
    },
    get scenarioId() {
      return scenarioIdRef.current;
    },
    consumeFireTrigger: () => {
      if (!fireTriggerFlagRef.current) return false;
      fireTriggerFlagRef.current = false;
      return true;
    },
    consumeFireReset: () => {
      if (!fireResetFlagRef.current) return false;
      fireResetFlagRef.current = false;
      return true;
    },
  });

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const dom = renderer.domElement;
    dom.style.display = "block";
    dom.style.width = "100%";
    dom.style.height = "100%";
    dom.style.cursor = "grab";
    dom.style.touchAction = "pan-y";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 150);
    camera.position.set(0.4, 4.9, 9.8);
    camera.lookAt(0, 1.35, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdbe6df, 1.95));
    const key = new THREE.DirectionalLight(0xffffff, 2.05);
    key.position.set(8, 16, 10);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);

    const grid = new THREE.GridHelper(32, 32, 0xc5d5dd, 0xd7e3e9);
    scene.add(grid);

    const groundGeo = new THREE.PlaneGeometry(32, 32);
    const groundMat = new THREE.MeshStandardMaterial({
      color: 0xf0f5f7,
      roughness: 0.9,
      metalness: 0.02,
    });
    const ground = new THREE.Mesh(groundGeo, groundMat);
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = -0.01;
    ground.receiveShadow = true;
    scene.add(ground);

    let activeModel = SIM_PROJECTS[0].builder();
    scene.add(activeModel.root);

    let yawOffset = -0.35;
    let isDragging = false;
    let lastX = 0;
    let isVisible = true;
    let hudTimer = 0;
    let simClock = 0;

    const onPointerDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      dom.style.cursor = "grabbing";
    };
    const onPointerMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      yawOffset += dx * 0.01;
    };
    const onPointerUp = () => {
      isDragging = false;
      dom.style.cursor = "grab";
    };

    dom.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    simApiRef.current = {
      switchProject: (nextProj) => {
        if (!nextProj) return;
        scene.remove(activeModel.root);
        activeModel.disposables.forEach((d) => d.dispose?.());
        activeModel = nextProj.builder();
        scene.add(activeModel.root);
        yawOffset = nextProj.id === "fireguard-suppression" ? -0.18 : -0.35;
      },
      reset: (proj) => {
        simClock = 0;
        yawOffset = proj?.id === "fireguard-suppression" ? -0.18 : -0.35;
        activeModel.root.rotation.set(0, yawOffset, 0);
      },
    };

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    let animId;
    let lastTime = performance.now();

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const rawDt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!isVisible) return;

      groundMat.color.setHex(activeScenarioRef.current.floorColor || 0xf0f5f7);

      if (runningRef.current) {
        const dt = rawDt * speedRef.current;
        simClock += dt;

        activeModel.root.rotation.set(0, yawOffset, 0);

        const metrics = activeModel.updateExtra?.(
          simClock,
          dt,
          speedRef.current,
          simStateRef.current
        );

        hudTimer += rawDt;
        if (hudTimer > 0.08 && metrics) {
          hudTimer = 0;
          setTelemetry({
            primaryMetric: metrics.primaryMetric,
            secondaryMetric: metrics.secondaryMetric,
            thirdMetric: metrics.thirdMetric,
            fourthMetric: metrics.fourthMetric,
          });
        }
      }

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      activeModel.disposables.forEach((d) => d.dispose?.());
      grid.geometry.dispose();
      grid.material.dispose();
      groundGeo.dispose();
      groundMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  const handleSelectProject = (proj) => {
    setProjectId(proj.id);
    setScenarioId(proj.scenarios[0].id);
    setSpecTab("architecture");
    simApiRef.current?.switchProject(proj);
  };

  const handleQuickAction = () => {
    setRunning(true);
    if (activeProject.supportsFireControls) {
      setScenarioId("active-flame");
      fireTriggerFlagRef.current = true;
    } else {
      setScenarioId("clear-sweep");
      simApiRef.current?.reset(activeProject);
    }
  };

  return (
    <section
      id="simulate-it"
      className="py-20 sm:py-28 border-b border-wb-line bg-transparent scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 tracking-wider uppercase block">
              06 / Simulate · Live Hardware &amp; Sensor Logic
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.02]"
              style={{ fontSize: "clamp(32px, 4.2vw, 52px)" }}
            >
              See your ideas <br />
              come to life.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Switch between two flagship ESP32 &amp; Arduino prototypes — the{" "}
              <strong className="text-wb-ink font-semibold">
                Smart Dual-Axis Solar Tracking System
              </strong>{" "}
              and{" "}
              <strong className="text-wb-ink font-semibold">
                FIREGUARD Automatic Fire Detection &amp; Suppression System
              </strong>{" "}
              — to test operating modes, environmental conditions, and live sensor telemetry.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setRunning((r) => !r)}
              className="wb-btn wb-btn-primary py-2.5 px-4 text-xs"
            >
              {running ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Stop Simulation</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Start Simulation</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleQuickAction}
              className="wb-btn wb-btn-secondary py-2.5 px-4 text-xs"
            >
              {activeProject.supportsFireControls ? (
                <>
                  <Flame className="w-3.5 h-3.5 text-[#DC2626]" />
                  <span>Trigger Flame Test</span>
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-500" />
                  <span>Sweep Sun E→W</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setScenarioId(activeProject.scenarios[0].id);
                simApiRef.current?.reset(activeProject);
              }}
              className="wb-btn wb-btn-secondary py-2.5 px-4 text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Main 3D Simulator + Control Sidebar */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: 3D Stage */}
          <div className="lg:col-span-8 wb-panel overflow-hidden flex flex-col min-h-[380px] sm:min-h-[450px]">
            <div className="px-4 py-2.5 bg-white border-b border-wb-line flex flex-wrap items-center justify-between gap-2 font-key text-xs">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-wb-ink font-semibold">
                  {activeProject.shortName.toUpperCase()}
                </span>
                <span className="text-wb-ink-3">·</span>
                <span className="text-[#1048AA] font-semibold">
                  {activeScenario.badge.toUpperCase()}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-wb-ink-3 text-[11px]">Speed:</span>
                  {SPEEDS.map((sp) => (
                    <button
                      key={sp}
                      type="button"
                      onClick={() => setSpeedScale(sp)}
                      className={`px-2 py-0.5 rounded-lg text-[11px] border cursor-pointer ${
                        speedScale === sp
                          ? "bg-wb-orange text-white border-wb-orange font-bold"
                          : "bg-wb-bench border-wb-line text-wb-ink-2 hover:text-wb-ink"
                      }`}
                    >
                      {sp}×
                    </button>
                  ))}
                </div>
                <Link
                  to="/projects"
                  className="hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-[#E8EFFA] text-[#1048AA] font-semibold hover:bg-[#1048AA] hover:text-white transition-colors"
                >
                  <span>All Projects</span>
                  <ArrowUpRight className="w-3 h-3" />
                </Link>
              </div>
            </div>

            <div className="relative flex-1 min-h-[300px] bg-white">
              {webglError ? (
                <div className="p-8 text-center font-key text-xs text-wb-ink-3">
                  3D interactive simulation requires WebGL.
                </div>
              ) : (
                <div ref={canvasRef} className="absolute inset-0 w-full h-full" />
              )}

              {/* Bottom Interactive System Bar inside Stage */}
              <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
                {activeProject.supportsSolarModes && (
                  <div className="pointer-events-auto inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-white/95 border border-wb-line shadow-wb-sm">
                    <Sun className="w-3.5 h-3.5 text-amber-500 ml-1.5 mr-0.5" />
                    {activeProject.modes.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setSolarMode(m.id)}
                        className={`px-2.5 py-1 rounded-lg font-key text-[11px] font-semibold transition-colors cursor-pointer ${
                          solarMode === m.id
                            ? "bg-[#1048AA] text-white"
                            : "text-wb-ink-2 hover:bg-wb-bench"
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                )}

                {activeProject.supportsFireControls && (
                  <div className="pointer-events-auto inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-white/95 border border-wb-line shadow-wb-sm">
                    <button
                      type="button"
                      onClick={() => {
                        setScenarioId("active-flame");
                        fireTriggerFlagRef.current = true;
                        setRunning(true);
                      }}
                      className="px-3 py-1 rounded-lg bg-[#DC2626] hover:bg-[#B91C1C] text-white font-key text-[11px] font-semibold flex items-center gap-1.5 cursor-pointer"
                    >
                      <Flame className="w-3.5 h-3.5" />
                      <span>Trigger Simulated Flame</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setScenarioId("safe-standby");
                        fireResetFlagRef.current = true;
                      }}
                      className="px-2.5 py-1 rounded-lg bg-wb-bench hover:bg-[#E2E8F0] text-wb-ink font-key text-[11px] font-semibold cursor-pointer"
                    >
                      Extinguish / Standby
                    </button>
                  </div>
                )}

                <span className="px-3 py-1 rounded-full bg-white/90 border border-wb-line font-key text-[11px] text-wb-ink-3 ml-auto">
                  Drag stage to rotate 360°
                </span>
              </div>
            </div>
          </div>

          {/* Right: Project Switcher + Project-Relatable Test Scenarios + Live Telemetry */}
          <div className="lg:col-span-4 wb-panel p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              {/* Project Switcher */}
              <div className="space-y-2">
                <span className="font-key text-xs text-wb-ink-3 font-semibold uppercase tracking-wider block">
                  Circuitron Flagship Concept
                </span>
                <div className="grid grid-cols-1 gap-2">
                  {SIM_PROJECTS.map((proj, idx) => {
                    const selected = proj.id === projectId;
                    return (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => handleSelectProject(proj)}
                        className={`p-3 rounded-xl border text-left transition-colors cursor-pointer space-y-1 ${
                          selected
                            ? "bg-[#1048AA] text-white border-[#1048AA]"
                            : "bg-wb-bench border-wb-line text-wb-ink hover:border-[#1048AA]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-ui text-xs sm:text-sm font-bold truncate">
                            0{idx + 1} · {proj.label}
                          </span>
                          <span
                            className={`font-key text-[10px] shrink-0 ${
                              selected ? "text-white/85" : "text-wb-ink-3"
                            }`}
                          >
                            {proj.controllerTag}
                          </span>
                        </div>
                        <p
                          className={`text-[11px] line-clamp-1 ${
                            selected ? "text-white/85" : "text-wb-ink-2"
                          }`}
                        >
                          {proj.category}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Project-Relevant Operating Conditions (replaces Gravity/Drop) */}
              <div className="space-y-2 pt-1 border-t border-wb-line">
                <span className="font-key text-xs text-wb-ink-3 font-semibold uppercase tracking-wider block">
                  {activeProject.scenariosTitle}
                </span>
                <div className="grid grid-cols-2 gap-2">
                  {activeProject.scenarios.map((sc) => {
                    const isActive = sc.id === activeScenario.id;
                    return (
                      <button
                        key={sc.id}
                        type="button"
                        onClick={() => {
                          setScenarioId(sc.id);
                          setRunning(true);
                          if (sc.id === "active-flame") {
                            fireTriggerFlagRef.current = true;
                          } else if (sc.id === "safe-standby") {
                            fireResetFlagRef.current = true;
                          }
                        }}
                        className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          isActive
                            ? "bg-wb-orange text-white border-wb-orange font-bold"
                            : "bg-wb-bench border-wb-line text-wb-ink hover:border-wb-orange"
                        }`}
                      >
                        <div className="font-ui text-xs font-bold flex items-center gap-1.5">
                          <span
                            className="w-2 h-2 rounded-full shrink-0"
                            style={{ backgroundColor: isActive ? "#FFFFFF" : sc.dot }}
                          />
                          <span className="truncate">{sc.name}</span>
                        </div>
                        <div
                          className={`font-key text-[10px] mt-0.5 truncate ${
                            isActive ? "text-white/85" : "text-wb-ink-3"
                          }`}
                        >
                          {sc.detail}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Sensor & Hardware Telemetry */}
              <div className="pt-3 border-t border-wb-line space-y-2 font-key text-xs">
                <span className="text-[10px] text-wb-ink-3 uppercase tracking-wider block">
                  Live Sensor Telemetry
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <div className="p-2.5 rounded-xl bg-wb-bench border border-wb-line space-y-1">
                    <span className="text-[10px] text-wb-ink-3 block truncate">
                      {telemetry.primaryMetric.label}
                    </span>
                    <span className="text-wb-ink font-bold text-sm tabular-nums block">
                      {telemetry.primaryMetric.value}
                    </span>
                    <div className="h-1 w-full bg-white rounded-full overflow-hidden">
                      <div
                        className="h-full w-full bg-[#1048AA] rounded-full transition-transform duration-150 ease-out"
                        style={{
                          transform: `scaleX(${Math.max(0.06, Math.min(1, telemetry.primaryMetric.ratio))})`,
                          transformOrigin: "left center",
                        }}
                      />
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-wb-bench border border-wb-line space-y-1">
                    <span className="text-[10px] text-wb-ink-3 block truncate">
                      {telemetry.secondaryMetric.label}
                    </span>
                    <span className="text-wb-ink font-bold text-sm tabular-nums block">
                      {telemetry.secondaryMetric.value}
                    </span>
                    <div className="h-1 w-full bg-white rounded-full overflow-hidden">
                      <div
                        className="h-full w-full bg-[#1048AA] rounded-full transition-transform duration-150 ease-out"
                        style={{
                          transform: `scaleX(${Math.max(0.06, Math.min(1, telemetry.secondaryMetric.ratio))})`,
                          transformOrigin: "left center",
                        }}
                      />
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-wb-bench border border-wb-line space-y-1">
                    <span className="text-[10px] text-wb-ink-3 block truncate">
                      {telemetry.thirdMetric.label}
                    </span>
                    <span className="text-[#1048AA] font-bold text-xs sm:text-sm tabular-nums block truncate">
                      {telemetry.thirdMetric.value}
                    </span>
                    <div className="h-1 w-full bg-white rounded-full overflow-hidden">
                      <div
                        className="h-full w-full bg-[#177A3C] rounded-full transition-transform duration-150 ease-out"
                        style={{
                          transform: `scaleX(${Math.max(0.06, Math.min(1, telemetry.thirdMetric.ratio))})`,
                          transformOrigin: "left center",
                        }}
                      />
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-wb-bench border border-wb-line space-y-1">
                    <span className="text-[10px] text-wb-ink-3 block truncate">
                      {telemetry.fourthMetric.label}
                    </span>
                    <span className="text-wb-ink font-bold text-xs sm:text-sm tabular-nums block truncate">
                      {telemetry.fourthMetric.value}
                    </span>
                    <div className="h-1 w-full bg-white rounded-full overflow-hidden">
                      <div
                        className="h-full w-full bg-[#1048AA] rounded-full transition-transform duration-150 ease-out"
                        style={{
                          transform: `scaleX(${Math.max(0.06, Math.min(1, telemetry.fourthMetric.ratio))})`,
                          transformOrigin: "left center",
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-2.5 border-t border-wb-line font-key text-[11px] text-wb-ink-3">
              {activeProject.footerSpec}
            </div>
          </div>
        </motion.div>

        {/* Detailed Interactive Engineering Documentation Panel for Active Project */}
        <div className="wb-panel p-5 sm:p-6 bg-white space-y-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-wb-line">
            <div className="space-y-1">
              <span className="font-key text-[11px] text-[#1048AA] font-bold uppercase tracking-wider">
                {activeProject.category}
              </span>
              <h3 className="font-brand font-bold text-xl sm:text-2xl text-wb-ink">
                {activeProject.projectTitle}
              </h3>
              <p className="text-xs sm:text-sm text-wb-ink-2 max-w-3xl">
                {activeProject.tagline}
              </p>
            </div>

            <div className="inline-flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-wb-bench border border-wb-line shrink-0">
              <button
                type="button"
                onClick={() => setSpecTab("architecture")}
                className={`px-3 py-1.5 rounded-lg font-key text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  specTab === "architecture"
                    ? "bg-[#1048AA] text-white"
                    : "text-wb-ink-2 hover:text-wb-ink"
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Architecture</span>
              </button>
              <button
                type="button"
                onClick={() => setSpecTab("components")}
                className={`px-3 py-1.5 rounded-lg font-key text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  specTab === "components"
                    ? "bg-[#1048AA] text-white"
                    : "text-wb-ink-2 hover:text-wb-ink"
                }`}
              >
                <Cpu className="w-3.5 h-3.5" />
                <span>Components ({activeProject.components.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setSpecTab("modes")}
                className={`px-3 py-1.5 rounded-lg font-key text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  specTab === "modes"
                    ? "bg-[#1048AA] text-white"
                    : "text-wb-ink-2 hover:text-wb-ink"
                }`}
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>
                  {activeProject.supportsSolarModes ? "Operating Modes" : "Code & Safety"}
                </span>
              </button>
            </div>
          </div>

          {specTab === "architecture" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {activeProject.architecture.map((node) => (
                <div
                  key={node.step}
                  className="p-4 rounded-xl bg-wb-bench border border-wb-line flex flex-col justify-between space-y-2"
                >
                  <span className="font-key text-[11px] font-bold text-[#1048AA]">
                    STAGE {node.step}
                  </span>
                  <h4 className="font-brand font-bold text-sm sm:text-base text-wb-ink">
                    {node.title}
                  </h4>
                  <p className="text-xs text-wb-ink-2">{node.detail}</p>
                </div>
              ))}
            </div>
          )}

          {specTab === "components" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {activeProject.components.map((item) => (
                <div
                  key={item.component}
                  className="px-4 py-3 rounded-xl bg-wb-bench border border-wb-line flex items-start justify-between gap-3"
                >
                  <div>
                    <div className="font-ui text-xs sm:text-sm font-bold text-wb-ink">
                      {item.component}
                    </div>
                    <div className="text-xs text-wb-ink-2 mt-0.5">{item.purpose}</div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {specTab === "modes" && activeProject.supportsSolarModes && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {activeProject.modes.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setSolarMode(m.id)}
                  className={`p-4 rounded-xl border text-left transition-colors cursor-pointer space-y-2 ${
                    solarMode === m.id
                      ? "bg-[#E8EFFA] border-[#1048AA]"
                      : "bg-wb-bench border-wb-line hover:border-[#1048AA]"
                  }`}
                >
                  <span className="font-key text-[11px] font-bold text-[#1048AA] uppercase">
                    {m.label}
                  </span>
                  <h4 className="font-brand font-bold text-sm sm:text-base text-wb-ink">
                    {m.title}
                  </h4>
                  <p className="text-xs text-wb-ink-2 leading-relaxed">{m.desc}</p>
                </button>
              ))}
            </div>
          )}

          {specTab === "modes" && activeProject.supportsFireControls && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
              <div className="lg:col-span-5 space-y-3">
                <h4 className="font-brand font-bold text-sm text-wb-ink">
                  Prototype Features
                </h4>
                <ul className="grid grid-cols-1 gap-1.5 text-xs text-wb-ink-2">
                  {activeProject.features.map((feat) => (
                    <li
                      key={feat}
                      className="px-3 py-2 rounded-lg bg-wb-bench border border-wb-line flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#1048AA] shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-7 space-y-3">
                <h4 className="font-brand font-bold text-sm text-wb-ink">
                  Arduino / ESP32 Detection Loop (`Code Final`)
                </h4>
                <pre className="p-4 rounded-xl bg-[#12161C] text-[#DAE5EA] font-key text-[11px] sm:text-xs overflow-x-auto leading-relaxed">
                  <code>{activeProject.firmwareCode}</code>
                </pre>
                <div className="p-3.5 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] text-xs leading-relaxed flex items-start gap-2.5">
                  <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-[#DC2626]" />
                  <span>{activeProject.safetyNote}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
