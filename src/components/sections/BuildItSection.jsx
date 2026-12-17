import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  Play,
  Pause,
  RotateCcw,
  Grid,
  Move3d,
  Maximize2,
  Minimize2,
} from "lucide-react";
import { buildCircuitronRover } from "../../three/circuitronRobot";

const ASSEMBLY_STEPS = [
  { step: 1, code: "01", title: "Chassis", detail: "Machined dual-deck chassis (160 × 110 mm) with brass standoffs.", partLabels: ["Chassis Deck"] },
  { step: 2, code: "02", title: "Motors and wheels", detail: "4× geared DC drive motors, rubber treaded wheels, and L298N driver.", partLabels: ["Drive Wheel 1", "Drive Wheel 2", "Drive Wheel 3", "Drive Wheel 4", "L298N Motor Driver"] },
  { step: 3, code: "03", title: "Controller", detail: "ESP32 DevKit dual-core controller mounted on isolated standoffs + 2S Li-Ion pack.", partLabels: ["ESP32 Controller", "Power Module"] },
  { step: 4, code: "04", title: "Sensors", detail: "SG90 servo turret with HC-SR04 ultrasonic array and front optical IR line sensors.", partLabels: ["Ultrasonic Turret", "IR Sensor Array"] },
  { step: 5, code: "05", title: "Wiring", detail: "Color-coded jumper harness routing 5V/3.3V power rails and PWM/Trigger signals.", partLabels: ["Wiring Harness"] },
  { step: 6, code: "06", title: "Complete robot", detail: "All 11 mechanical & electronic assemblies locked and calibrated for deployment.", partLabels: [] },
];

export default function BuildItSection() {
  const [activeStep, setActiveStep] = useState(6);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [showGrid, setShowGrid] = useState(true);
  const [showAxes, setShowAxes] = useState(true);
  const [modelScale, setModelScale] = useState(1.0);
  const [modelRotDeg, setModelRotDeg] = useState(0);
  const [webglError, setWebglError] = useState(false);

  const canvasRef = useRef(null);
  const stateRef = useRef({
    activeStep: 6,
    showGrid: true,
    showAxes: true,
    modelScale: 1.0,
    modelRotDeg: 0,
    resetCam: null,
  });
  stateRef.current.activeStep = activeStep;
  stateRef.current.showGrid = showGrid;
  stateRef.current.showAxes = showAxes;
  stateRef.current.modelScale = modelScale;
  stateRef.current.modelRotDeg = modelRotDeg;

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => {
        if (prev >= 6) {
          setIsAutoPlaying(false);
          return 6;
        }
        return prev + 1;
      });
    }, 1150);
    return () => clearInterval(timer);
  }, [isAutoPlaying]);

  useEffect(() => {
    const container = canvasRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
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
    dom.style.touchAction = "pan-y";
    container.appendChild(dom);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 150);
    const lookTarget = new THREE.Vector3(0, 1.25, 0);

    scene.add(new THREE.HemisphereLight(0xffffff, 0xdbe6df, 1.9));
    const key = new THREE.DirectionalLight(0xffffff, 2.0);
    key.position.set(10, 16, 10);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    scene.add(key);

    const grid = new THREE.GridHelper(32, 32, 0xcfe8d6, 0xcfe8d6);
    scene.add(grid);

    const axesHelper = new THREE.AxesHelper(4.5);
    axesHelper.position.y = 0.02;
    scene.add(axesHelper);

    const shadowGeo = new THREE.PlaneGeometry(30, 30);
    const shadowMat = new THREE.ShadowMaterial({ opacity: 0.14 });
    const shadowPlane = new THREE.Mesh(shadowGeo, shadowMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = 0.005;
    shadowPlane.receiveShadow = true;
    scene.add(shadowPlane);

    const rover = buildCircuitronRover();
    scene.add(rover.root);

    const partStepMap = new Map();
    rover.parts.forEach((part) => {
      const label = part.userData.partLabel;
      const found = ASSEMBLY_STEPS.find((s) => s.partLabels.includes(label));
      partStepMap.set(part, found ? found.step : 1);
      part.userData.dropProgress = 1;
    });

    let yaw = 0.72;
    let pitch = 0.48;
    let radius = 11.4;
    let targetYaw = yaw;
    let targetPitch = pitch;
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    let isVisible = true;

    stateRef.current.resetCam = () => {
      targetYaw = 0.72;
      targetPitch = 0.48;
      setModelScale(1.0);
      setModelRotDeg(0);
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

    const onDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.style.cursor = "grabbing";
      try {
        dom.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onMove = (e) => {
      if (!isDragging) return;
      targetYaw -= (e.clientX - lastX) * 0.008;
      targetPitch = Math.max(0.18, Math.min(1.2, targetPitch + (e.clientY - lastY) * 0.006));
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = (e) => {
      isDragging = false;
      dom.style.cursor = "grab";
      try {
        dom.releasePointerCapture(e.pointerId);
      } catch {}
    };

    dom.style.cursor = "grab";
    dom.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);

    let animId;
    let lastTime = performance.now();

    const animate = (now) => {
      animId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (!isVisible) return;

      const s = stateRef.current;
      grid.visible = s.showGrid;
      axesHelper.visible = s.showAxes;

      const targetS = s.modelScale;
      rover.root.scale.lerp(new THREE.Vector3(targetS, targetS, targetS), Math.min(1, dt * 8));
      const targetR = (s.modelRotDeg * Math.PI) / 180;
      rover.root.rotation.y += (targetR - rover.root.rotation.y) * Math.min(1, dt * 8);

      rover.parts.forEach((part) => {
        const reqStep = partStepMap.get(part) || 1;
        const visible = s.activeStep >= reqStep;
        part.visible = visible;
        if (visible) {
          part.userData.dropProgress = Math.min(1, (part.userData.dropProgress || 0) + dt * 3.8);
          const ease = 1 - Math.pow(1 - part.userData.dropProgress, 3);
          const home = part.userData.homePos;
          if (home) part.position.set(home.x, home.y + (1 - ease) * 2.2, home.z);
        } else {
          part.userData.dropProgress = 0;
        }
      });

      yaw += (targetYaw - yaw) * Math.min(1, dt * 10);
      pitch += (targetPitch - pitch) * Math.min(1, dt * 10);
      camera.position.set(
        lookTarget.x + radius * Math.cos(pitch) * Math.sin(yaw),
        lookTarget.y + radius * Math.sin(pitch),
        lookTarget.z + radius * Math.cos(pitch) * Math.cos(yaw)
      );
      camera.lookAt(lookTarget);

      renderer.render(scene, camera);
    };

    animId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      rover.disposables.forEach((d) => d.dispose?.());
      grid.geometry.dispose();
      grid.material.dispose();
      axesHelper.dispose();
      shadowGeo.dispose();
      shadowMat.dispose();
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  const currentStepInfo = ASSEMBLY_STEPS.find((s) => s.step === activeStep) || ASSEMBLY_STEPS[5];

  const handlePlayAssembly = () => {
    if (isAutoPlaying) {
      setIsAutoPlaying(false);
      return;
    }
    setActiveStep(1);
    setIsAutoPlaying(true);
  };

  return (
    <section
      id="build-it"
      className="py-20 sm:py-28 border-b border-wb-line bg-wb-bench scroll-mt-[76px]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="font-key text-xs text-wb-ink-3 tracking-wider uppercase block">
              05 / CAD · Build it.
            </span>
            <h2
              className="font-brand font-bold text-[#1048AA] tracking-[-0.04em] leading-[1.02]"
              style={{ fontSize: "clamp(32px, 4.2vw, 52px)" }}
            >
              Imagine it. <br />
              Design it in 3D.
            </h2>
            <p className="text-[15px] sm:text-base text-wb-ink-2">
              Sketch the chassis, drop in motors and wheels, and snap them
              together on a real 3D workbench. Every part is measured, so what
              you build here matches your bench.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button type="button" onClick={handlePlayAssembly} className="wb-btn wb-btn-primary py-2.5 px-4 text-xs">
              {isAutoPlaying ? (
                <>
                  <Pause className="w-3.5 h-3.5" />
                  <span>Pause Sequence</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  <span>Auto-Assemble</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => stateRef.current.resetCam?.()}
              className="wb-btn wb-btn-secondary py-2.5 px-4 text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5 text-wb-orange" />
              <span>Reset View</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-4 wb-panel p-5 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-wb-line">
                <span className="font-key text-xs text-wb-ink font-semibold uppercase tracking-wider">
                  Assembly Sequence
                </span>
                <span className="font-key text-[11px] text-wb-orange font-semibold">
                  STAGE 0{activeStep} / 06
                </span>
              </div>

              <div className="space-y-1.5">
                {ASSEMBLY_STEPS.map((st) => {
                  const isActive = activeStep === st.step;
                  const isBuilt = activeStep >= st.step;
                  return (
                    <button
                      key={st.step}
                      type="button"
                      onClick={() => {
                        setIsAutoPlaying(false);
                        setActiveStep(st.step);
                      }}
                      className={`w-full text-left px-3.5 py-2.5 rounded-xl border transition-colors flex items-center justify-between gap-2 ${
                        isActive
                          ? "bg-wb-orange text-white border-wb-orange font-bold"
                          : isBuilt
                          ? "bg-wb-bench border-wb-line text-wb-ink hover:border-wb-orange"
                          : "bg-white border-wb-line text-wb-ink-3 hover:text-wb-ink"
                      }`}
                    >
                      <div className="flex items-center gap-2.5 text-xs font-key">
                        <span>{st.code}</span>
                        <span>—</span>
                        <span className="font-ui font-semibold">{st.title}</span>
                      </div>
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? "bg-white" : isBuilt ? "bg-wb-axis" : "bg-wb-line"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-wb-line space-y-3">
              <span className="font-key text-[10px] text-wb-ink-3 uppercase tracking-wider block">
                Quick Transform Tools
              </span>

              <div className="space-y-1">
                <div className="flex justify-between font-key text-[11px]">
                  <span className="text-wb-ink-3">Rotate Y</span>
                  <span className="text-wb-ink font-semibold">{modelRotDeg}°</span>
                </div>
                <input
                  type="range"
                  min="-180"
                  max="180"
                  step="5"
                  value={modelRotDeg}
                  onChange={(e) => setModelRotDeg(Number(e.target.value))}
                  className="w-full accent-[#1048AA]"
                  aria-label="Rotate 3D robot model"
                />
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="font-key text-[11px] text-wb-ink-3">
                  Scale: {(modelScale * 100).toFixed(0)}%
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setModelScale((s) => Math.max(0.75, Number((s - 0.1).toFixed(2))))}
                    className="p-1.5 rounded-lg bg-wb-bench border border-wb-line hover:border-wb-orange text-wb-ink"
                    aria-label="Scale down"
                  >
                    <Minimize2 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setModelScale((s) => Math.min(1.3, Number((s + 0.1).toFixed(2))))}
                    className="p-1.5 rounded-lg bg-wb-bench border border-wb-line hover:border-wb-orange text-wb-ink"
                    aria-label="Scale up"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-8 wb-panel overflow-hidden flex flex-col min-h-[380px] sm:min-h-[470px]">
            <div className="px-4 py-2.5 bg-white border-b border-wb-line flex flex-wrap items-center justify-between gap-2">
              <div className="font-key text-xs text-wb-ink flex items-center gap-2">
                <span className="text-wb-orange font-semibold">
                  {currentStepInfo.code} — {currentStepInfo.title}
                </span>
                <span className="hidden sm:inline text-wb-ink-3">· 160 × 110 mm</span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setShowGrid((g) => !g)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-ui font-semibold border flex items-center gap-1 transition-colors ${
                    showGrid
                      ? "bg-wb-orange text-white border-wb-orange"
                      : "bg-wb-bench border-wb-line text-wb-ink-2"
                  }`}
                >
                  <Grid className="w-3 h-3" />
                  <span>Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowAxes((a) => !a)}
                  className={`px-2.5 py-1 rounded-xl text-[11px] font-ui font-semibold border flex items-center gap-1 transition-colors ${
                    showAxes
                      ? "bg-wb-orange text-white border-wb-orange"
                      : "bg-wb-bench border-wb-line text-wb-ink-2"
                  }`}
                >
                  <Move3d className="w-3 h-3" />
                  <span>Axes</span>
                </button>
              </div>
            </div>

            <div className="relative flex-1 min-h-[300px] bg-white">
              {webglError ? (
                <div className="p-8 text-center font-key text-xs text-wb-ink-3">
                  3D CAD preview requires WebGL.
                </div>
              ) : (
                <div ref={canvasRef} className="absolute inset-0 w-full h-full" />
              )}
            </div>

            <div className="px-4 py-3 bg-wb-bench border-t border-wb-line flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
              <span className="text-wb-ink font-medium">{currentStepInfo.detail}</span>
              <span className="font-key text-[11px] text-wb-ink-3 shrink-0">
                Drag to orbit camera
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
